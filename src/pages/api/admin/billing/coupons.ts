import type { APIRoute } from 'astro';
import { getD1Database } from '@/lib/db/client';
import { requireAdmin } from '@/lib/auth/guards';
import { formatErrorResponse, ValidationError } from '@/lib/errors';
import { executeQuery, executeMutation, fetchFirst } from '@/lib/db/query';
import { DodoPaymentsService } from '@/services/billing/dodo-payments.service';

export const prerender = false;

/**
 * Admin coupon management.
 * POST { action: 'create', code, discountType, discountValue, maxUses?, expiresAt? }
 *   Creates the coupon locally AND the matching discount in Dodo Payments
 *   (current mode), so checkout totals actually drop.
 * POST { action: 'toggle', id }  — activate/deactivate locally.
 * POST { action: 'delete', id }  — remove locally (Dodo code stays but is
 *   never passed to checkout again; checkout locks discount entry).
 */
export const POST: APIRoute = async ({ request, locals }) => {
  try {
    requireAdmin(locals);
    const env = locals.runtime?.env;
    const db = getD1Database(env);
    if (!db) throw new ValidationError('Database unavailable');

    const body = (await request.json().catch(() => ({}))) as any;
    const action = body.action || 'create';

    if (action === 'toggle' || action === 'delete') {
      if (!body.id) throw new ValidationError('Coupon id required');
      if (action === 'toggle') {
        await executeMutation(db as any, 'UPDATE coupons SET is_active = 1 - is_active WHERE id = ?', [body.id]);
      } else {
        await executeMutation(db as any, 'DELETE FROM coupons WHERE id = ?', [body.id]);
      }
      return json({ success: true });
    }

    // create
    const code = String(body.code || '').trim().toUpperCase();
    const discountType = body.discountType === 'flat' ? 'flat' : 'percentage';
    const discountValue = Number(body.discountValue);
    const maxUses = body.maxUses ? Math.max(1, Math.floor(Number(body.maxUses))) : null;
    const expiresAt = body.expiresAt ? String(body.expiresAt) : null;

    if (!/^[A-Z0-9_-]{3,16}$/.test(code)) {
      throw new ValidationError('Coupon code must be 3–16 characters: letters, numbers, - or _');
    }
    if (!Number.isFinite(discountValue) || discountValue <= 0) {
      throw new ValidationError('Discount value must be greater than 0');
    }
    if (discountType === 'percentage' && discountValue > 100) {
      throw new ValidationError('Percentage discount cannot exceed 100');
    }

    const existing = await fetchFirst<any>(db as any, 'SELECT id FROM coupons WHERE code = ?', [code]);
    if (existing) throw new ValidationError(`Coupon "${code}" already exists`);

    const settings = await executeQuery<{ key: string; value: string }>(
      db as any,
      'SELECT key, value FROM site_settings WHERE key IN (?, ?)',
      ['dodo_api_key', 'dodo_mode']
    );
    const configMap: Record<string, string> = {};
    for (const s of settings) configMap[s.key] = s.value;
    const mode = configMap.dodo_mode === 'live' ? 'live' : 'test';
    const apiKey = configMap.dodo_api_key || (env as any)?.DODO_PAYMENTS_API_KEY;
    if (!apiKey) {
      throw new ValidationError('Dodo Payments API key is not saved yet. Add it in Admin → Billing first.');
    }

    const dodoService = new DodoPaymentsService({ apiKey, mode });
    const { discountId } = await dodoService.createDiscount({
      code,
      type: discountType,
      value: discountValue,
      maxUses,
      expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null
    });

    const id = `cpn_${crypto.randomUUID().slice(0, 8)}`;
    await executeMutation(
      db as any,
      `INSERT INTO coupons (id, code, discount_type, discount_value, max_uses, expires_at, is_active, dodo_discount_id, dodo_mode)
       VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      [id, code, discountType, discountValue, maxUses, expiresAt, discountId, mode]
    );

    return json({ success: true, data: { id, code, mode } });
  } catch (error) {
    const formatted = formatErrorResponse(error);
    return new Response(JSON.stringify(formatted.body), {
      status: formatted.statusCode,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

function json(body: any) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}
