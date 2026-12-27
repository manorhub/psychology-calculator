import type { APIRoute } from 'astro';
import { WebhookService } from '@/services/billing/webhook.service';
import { DodoPaymentsService } from '@/services/billing/dodo-payments.service';
import { formatErrorResponse, UnauthorizedError } from '@/lib/errors';
import { fetchFirst } from '@/lib/db/query';
import { logger } from '@/lib/logger';

export const prerender = false;

/**
 * Dodo Payments webhook endpoint.
 * Configure in Dodo dashboard → Developer → Webhooks:
 *   URL:    https://www.psychologycalculator.com/api/webhooks/dodo-payments
 *   Events: payment.succeeded, payment.failed, refund.succeeded
 * The whsec_ signing secret goes in Admin → Settings (Dodo Payments card).
 */
export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const env = locals.runtime?.env;
    const db = env?.DB || null;

    // Standard Webhooks headers (svix-* fallback per spec)
    const webhookId = request.headers.get('webhook-id') || request.headers.get('svix-id');
    const webhookTimestamp =
      request.headers.get('webhook-timestamp') || request.headers.get('svix-timestamp');
    const webhookSignature =
      request.headers.get('webhook-signature') || request.headers.get('svix-signature');

    if (!webhookId || !webhookTimestamp || !webhookSignature) {
      logger.warn('Dodo Payments webhook missing signature headers');
      throw new UnauthorizedError('Missing webhook signature headers');
    }

    const rawBody = await request.text();

    const secretRow = db
      ? await fetchFirst<{ value: string }>(
          db,
          "SELECT value FROM site_settings WHERE key = 'dodo_webhook_secret'"
        )
      : null;

    const webhookSecret = secretRow?.value || (env as any)?.DODO_PAYMENTS_WEBHOOK_SECRET;

    const dodoService = new DodoPaymentsService({ webhookSecret });
    const webhookService = new WebhookService(db, undefined, dodoService);
    const result = await webhookService.processDodoWebhook(rawBody, {
      id: webhookId,
      timestamp: webhookTimestamp,
      signature: webhookSignature
    });

    return new Response(
      JSON.stringify({
        success: true,
        status: result.status,
        eventId: result.eventId,
        eventName: result.eventName
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  } catch (error: any) {
    const formatted = formatErrorResponse(error);
    logger.error(
      'Dodo webhook processing failed',
      undefined,
      error instanceof Error ? error : new Error(String(error))
    );
    return new Response(JSON.stringify(formatted.body), {
      status: formatted.statusCode,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
