import type { APIRoute } from 'astro';
import { getD1Database } from '@/lib/db/client';
import { requireAdmin } from '@/lib/auth/guards';
import { formatErrorResponse, ValidationError } from '@/lib/errors';
import { executeQuery, executeMutation } from '@/lib/db/query';
import { DodoPaymentsService } from '@/services/billing/dodo-payments.service';

export const prerender = false;

/**
 * Admin one-click Dodo Payments setup.
 * Reads the API key + mode saved in Admin → Settings, creates one
 * one-time-price product per credit package in the merchant's Dodo
 * account (skipping packages already linked for this mode), and stores
 * the product IDs on credit_packages. Test and live product IDs are
 * kept in separate columns, so switching modes never mixes them up.
 * The API key itself is never returned.
 */
export const POST: APIRoute = async ({ locals }) => {
  try {
    requireAdmin(locals);
    const env = locals.runtime?.env;
    const db = getD1Database(env);
    if (!db) throw new ValidationError('Database unavailable');

    const settings = await executeQuery<{ key: string; value: string }>(
      db as any,
      'SELECT key, value FROM site_settings WHERE key IN (?, ?, ?)',
      ['dodo_api_key', 'dodo_mode', 'dodo_webhook_secret']
    );
    const configMap: Record<string, string> = {};
    for (const s of settings) configMap[s.key] = s.value;

    const mode = configMap.dodo_mode === 'live' ? 'live' : 'test';
    const apiKey = configMap.dodo_api_key || (env as any)?.DODO_PAYMENTS_API_KEY;
    if (!apiKey) {
      throw new ValidationError(
        'Dodo Payments API key is not saved yet. Paste it in Admin → Settings → Dodo Payments, save, then run setup.'
      );
    }

    const dodoService = new DodoPaymentsService({ apiKey, mode });
    const idColumn = mode === 'live' ? 'dodo_product_id_live' : 'dodo_product_id_test';

    const packages = await executeQuery<any>(
      db as any,
      'SELECT * FROM credit_packages WHERE is_active = 1 ORDER BY sort_order ASC'
    );

    const results: Array<{ slug: string; name: string; productId: string; created: boolean }> = [];

    for (const pkg of packages) {
      if (pkg[idColumn]) {
        results.push({ slug: pkg.slug, name: pkg.name, productId: pkg[idColumn], created: false });
        continue;
      }
      const { productId } = await dodoService.createProduct({
        name: `${pkg.name} — ${pkg.credits} AI Report Credits`,
        description: pkg.description || undefined,
        priceCents: Math.round(Number(pkg.price) * 100),
        currency: pkg.currency || 'USD'
      });
      await executeMutation(
        db as any,
        `UPDATE credit_packages SET ${idColumn} = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [productId, pkg.id]
      );
      results.push({ slug: pkg.slug, name: pkg.name, productId, created: true });
    }

    return new Response(
      JSON.stringify({
        success: true,
        data: {
          mode,
          webhookSecretSet: !!configMap.dodo_webhook_secret,
          packages: results,
          message:
            results.some((r) => r.created)
              ? `Created ${results.filter((r) => r.created).length} product(s) in Dodo ${mode} mode and linked them.`
              : `All packages already linked in Dodo ${mode} mode.`
        }
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    const formatted = formatErrorResponse(error);
    return new Response(JSON.stringify(formatted.body), {
      status: formatted.statusCode,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
