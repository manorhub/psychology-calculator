import type { APIRoute } from 'astro';
import { LemonSqueezyService } from '@/services/billing/lemon-squeezy.service';
import { DodoPaymentsService } from '@/services/billing/dodo-payments.service';
import { formatErrorResponse, UnauthorizedError, ValidationError, NotFoundError } from '@/lib/errors';
import { executeQuery } from '@/lib/db/query';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals, url }) => {
  try {
    const user = locals.user;
    if (!user) {
      throw new UnauthorizedError('Authentication required to start checkout');
    }

    const env = locals.runtime?.env;
    const db = env?.DB || null;

    // Active gateway is chosen in Admin → Settings (payment_provider).
    // Default stays Lemon Squeezy until Dodo Payments is configured + selected.
    const settings = await executeQuery<{ key: string; value: string }>(
      db as any,
      'SELECT key, value FROM site_settings WHERE key IN (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        'payment_provider',
        'lemon_squeezy_enabled',
        'lemon_squeezy_api_key',
        'lemon_squeezy_store_id',
        'lemon_squeezy_mode',
        'dodo_api_key',
        'dodo_mode',
        'dodo_enabled'
      ]
    );

    const configMap: Record<string, string> = {};
    for (const s of settings) {
      configMap[s.key] = s.value;
    }

    const provider = configMap.payment_provider === 'dodopayments' ? 'dodopayments' : 'lemon_squeezy';

    if (provider === 'lemon_squeezy' && configMap.lemon_squeezy_enabled === 'false') {
      throw new ValidationError('Purchases are currently paused for system maintenance');
    }
    if (provider === 'dodopayments' && configMap.dodo_enabled === 'false') {
      throw new ValidationError('Purchases are currently paused for system maintenance');
    }

    const body = (await request.json().catch(() => ({}))) as {
      packageId?: string;
      packageSlug?: string;
      planId?: string;
      planSlug?: string;
      couponCode?: string;
    };

    const targetPkgId = body.packageId || body.planId;
    const targetPkgSlug = body.packageSlug || body.planSlug;

    const { CreditService } = await import('@/services/credit.service');
    const creditService = new CreditService(db as any);

    let creditPkg: any = targetPkgId
      ? await creditService.getPackageById(targetPkgId)
      : targetPkgSlug
        ? await creditService.getPackageBySlug(targetPkgSlug)
        : null;

    if (!creditPkg) {
      const activePackages = await creditService.getPackages(true);
      creditPkg = activePackages[0] || null;
    }

    if (!creditPkg) {
      throw new NotFoundError('Selected credit package does not exist or is currently inactive');
    }

    const origin = url.origin;
    const successUrl = `${origin}/dashboard/credits?status=success`;
    const cancelUrl = `${origin}/pricing?status=cancelled`;

    let checkoutResult: { checkoutUrl: string };

    if (provider === 'dodopayments') {
      const mode = configMap.dodo_mode === 'live' ? 'live' : 'test';
      const dodoService = new DodoPaymentsService({
        apiKey: configMap.dodo_api_key || (env as any)?.DODO_PAYMENTS_API_KEY,
        mode
      });

      // Coupon validation (admin-created coupons; discount itself lives in Dodo)
      let discountCode: string | undefined;
      const rawCoupon = (body.couponCode || '').trim().toUpperCase();
      if (rawCoupon) {
        const couponRows = await executeQuery<any>(
          db as any,
          'SELECT * FROM coupons WHERE code = ? LIMIT 1',
          [rawCoupon]
        ).catch(() => []);
        const coupon = couponRows[0];
        if (!coupon || !coupon.is_active) {
          throw new ValidationError('This coupon code is not valid.');
        }
        if (coupon.dodo_mode && coupon.dodo_mode !== mode) {
          throw new ValidationError('This coupon code is not valid for the current checkout mode.');
        }
        if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
          throw new ValidationError('This coupon code has expired.');
        }
        if (coupon.max_uses && coupon.used_count >= coupon.max_uses) {
          throw new ValidationError('This coupon code has reached its usage limit.');
        }
        discountCode = coupon.code;
      }

      checkoutResult = await dodoService.createCheckout({
        productId:
          (mode === 'live' ? creditPkg.dodo_product_id_live : creditPkg.dodo_product_id_test) || '',
        userEmail: user.email,
        userName: user.profile?.displayName || undefined,
        userId: user.id,
        packageId: creditPkg.id,
        successUrl,
        cancelUrl,
        discountCode
      });
    } else {
      const lsService = new LemonSqueezyService({
        apiKey: configMap.lemon_squeezy_api_key,
        storeId: configMap.lemon_squeezy_store_id,
        mode: (configMap.lemon_squeezy_mode as any) || 'test'
      });

      checkoutResult = await lsService.createCheckout({
        variantId: creditPkg.lemon_squeezy_variant_id || 'var_credits_20',
        userEmail: user.email,
        userName: user.profile?.displayName || undefined,
        userId: user.id,
        planId: creditPkg.id,
        successUrl,
        cancelUrl
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        data: checkoutResult
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    const formatted = formatErrorResponse(error);
    return new Response(JSON.stringify(formatted.body), {
      status: formatted.statusCode,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
