import { BaseService } from '../base.service';
import { ExternalServiceError, ValidationError } from '@/lib/errors';

export interface DodoPaymentsConfig {
  apiKey?: string;
  webhookSecret?: string;
  mode?: 'test' | 'live';
}

export interface CreateDodoCheckoutOptions {
  productId: string;
  userEmail: string;
  userName?: string;
  userId: string;
  packageId: string;
  successUrl?: string;
  cancelUrl?: string;
  discountCode?: string;
}

/**
 * Dodo Payments (Merchant of Record) integration.
 * Docs: https://docs.dodopayments.com
 * - Checkout: POST /checkouts (product_cart, customer, metadata, return_url)
 * - Webhooks: Standard Webhooks spec (webhook-id / webhook-timestamp /
 *   webhook-signature headers, whsec_ secret, HMAC-SHA256 base64)
 * - Test keys (dodo_test_*) -> https://test.dodopayments.com
 * - Live keys (dodo_live_*) -> https://live.dodopayments.com
 */
export class DodoPaymentsService extends BaseService {
  private readonly apiKey: string | null;
  private readonly webhookSecret: string | null;
  private readonly mode: 'test' | 'live';
  private readonly baseUrl: string;

  constructor(config?: DodoPaymentsConfig) {
    super('DodoPaymentsService');
    this.apiKey = config?.apiKey || null;
    this.webhookSecret = config?.webhookSecret || null;
    this.mode = config?.mode === 'live' ? 'live' : 'test';
    this.baseUrl =
      this.mode === 'live' ? 'https://live.dodopayments.com' : 'https://test.dodopayments.com';
  }

  public get isConfigured(): boolean {
    return !!this.apiKey && !this.apiKey.includes('placeholder');
  }

  /**
   * Verifies a Standard Webhooks signature (Dodo Payments webhooks).
   * Signed content: "{webhook-id}.{webhook-timestamp}.{raw body}"
   * Key: base64-decoded part of the whsec_ secret after the prefix.
   * Signature header: space-separated "v1,<base64>" entries.
   */
  public async verifyWebhookSignature(
    rawBody: string,
    webhookId: string | null,
    webhookTimestamp: string | null,
    webhookSignature: string | null,
    overrideSecret?: string
  ): Promise<boolean> {
    const secret = overrideSecret || this.webhookSecret;
    if (!secret || !webhookId || !webhookTimestamp || !webhookSignature) {
      this.logger.warn('Dodo webhook verification failed: missing secret or headers');
      return false;
    }

    // Reject stale timestamps (5-minute window, per Standard Webhooks)
    const ts = Number(webhookTimestamp);
    if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) {
      this.logger.warn('Dodo webhook verification failed: stale timestamp');
      return false;
    }

    try {
      const secretPart = secret.startsWith('whsec_') ? secret.slice('whsec_'.length) : secret;
      const keyBytes = Uint8Array.from(atob(secretPart), (c) => c.charCodeAt(0));
      const cryptoKey = await crypto.subtle.importKey(
        'raw',
        keyBytes as BufferSource,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );

      const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
      const signatureBuffer = await crypto.subtle.sign(
        'HMAC',
        cryptoKey,
        new TextEncoder().encode(signedContent) as BufferSource
      );
      const expected = btoa(String.fromCharCode(...new Uint8Array(signatureBuffer)));

      // Header may carry several space-separated "v1,<base64>" entries
      // (e.g. during secret rotation); any v1 match is valid.
      for (const entry of webhookSignature.split(' ')) {
        const [version, value] = entry.split(',', 2);
        if (version === 'v1' && value && timingSafeEqual(value, expected)) {
          return true;
        }
      }
      return false;
    } catch (err) {
      this.logger.error(
        'Error verifying Dodo webhook signature',
        undefined,
        err instanceof Error ? err : new Error(String(err))
      );
      return false;
    }
  }

  /**
   * Creates a Dodo Payments hosted checkout session for a one-time product.
   * user_id / package_id ride along in metadata and come back on the
   * payment.succeeded webhook, which is what grants the credits.
   */
  public async createCheckout(
    options: CreateDodoCheckoutOptions
  ): Promise<{ checkoutUrl: string; sessionId?: string }> {
    const { productId, userEmail, userName, userId, packageId, successUrl, cancelUrl, discountCode } = options;

    if (!productId) {
      throw new ValidationError(
        'Dodo Payments product is not linked for this package yet. Run the Dodo setup in Admin → Settings.'
      );
    }

    if (!this.isConfigured) {
      this.logger.info('Simulating Dodo Payments checkout (no API key configured)', {
        productId,
        userId,
        packageId
      });
      const simulatedUrl = `/pricing?simulated_checkout=true&provider=dodopayments&package=${encodeURIComponent(packageId)}&user=${encodeURIComponent(userId)}`;
      return { checkoutUrl: simulatedUrl };
    }

    const payload: Record<string, any> = {
      product_cart: [{ product_id: productId, quantity: 1 }],
      customer: {
        email: userEmail,
        name: userName || userEmail.split('@')[0]
      },
      metadata: {
        user_id: userId,
        package_id: packageId,
        ...(discountCode ? { coupon_code: discountCode } : {})
      },
      return_url: successUrl || 'https://psychologycalculator.com/dashboard/credits?status=success'
    };
    if (discountCode) {
      payload.discount_codes = [discountCode];
      // Lock the code: customer cannot remove/replace it on Dodo's page.
      payload.feature_flags = { allow_discount_code: false };
    }
    if (cancelUrl) payload.cancel_url = cancelUrl;

    try {
      const response = await fetch(`${this.baseUrl}/checkouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        this.logger.error('Dodo Payments createCheckout failed', {
          status: response.status,
          errorText: errorText.slice(0, 500)
        });
        throw new ExternalServiceError(
          `Failed to initialize Dodo Payments checkout: ${response.status}`
        );
      }

      const json = (await response.json()) as any;
      const checkoutUrl = json?.checkout_url;
      if (!checkoutUrl) {
        throw new ExternalServiceError('Dodo Payments did not return a valid checkout URL');
      }
      return { checkoutUrl, sessionId: json?.session_id };
    } catch (err: any) {
      if (err instanceof ExternalServiceError) throw err;
      throw new ExternalServiceError(`Dodo Payments checkout connection error: ${err.message}`);
    }
  }

  /**
   * Creates a one-time-price product (used by the admin setup action to
   * create the credit-pack products in the merchant's Dodo account).
   * Price is in the smallest currency unit (cents for USD).
   */
  public async createProduct(options: {
    name: string;
    description?: string;
    priceCents: number;
    currency?: string;
  }): Promise<{ productId: string }> {
    if (!this.isConfigured) {
      throw new ValidationError('Dodo Payments API key is not configured');
    }

    const response = await fetch(`${this.baseUrl}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        name: options.name,
        description: options.description || undefined,
        tax_category: 'digital_products',
        price: {
          type: 'one_time_price',
          currency: options.currency || 'USD',
          price: options.priceCents,
          discount: 0,
          purchasing_power_parity: false
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      this.logger.error('Dodo Payments createProduct failed', {
        status: response.status,
        errorText: errorText.slice(0, 500)
      });
      throw new ExternalServiceError(
        `Failed to create Dodo Payments product "${options.name}": ${response.status}`
      );
    }

    const json = (await response.json()) as any;
    const productId = json?.product_id;
    if (!productId) {
      throw new ExternalServiceError('Dodo Payments did not return a product ID');
    }
    return { productId };
  }

  /**
   * Creates a discount code in Dodo (POST /discounts) so an admin coupon
   * actually reduces the checkout total. Percentage amount is basis points
   * (1500 = 15%); flat amount is USD cents via currency_options.
   * Requires the API key to have Discounts Write permission.
   */
  public async createDiscount(options: {
    code: string;
    type: 'percentage' | 'flat';
    value: number; // percent (e.g. 20) or USD amount (e.g. 2)
    maxUses?: number | null;
    expiresAt?: string | null;
  }): Promise<{ discountId: string; code: string }> {
    if (!this.isConfigured) {
      throw new ValidationError('Dodo Payments API key is not configured');
    }

    const payload: Record<string, any> = {
      code: options.code.toUpperCase(),
      type: options.type,
      amount:
        options.type === 'percentage'
          ? Math.round(options.value * 100)
          : Math.round(options.value * 100)
    };
    if (options.type === 'flat') {
      payload.currency_options = [
        { currency: 'USD', max_amount_possible: Math.round(options.value * 100) }
      ];
    }
    if (options.maxUses && options.maxUses > 0) payload.usage_limit = options.maxUses;
    if (options.expiresAt) payload.expires_at = options.expiresAt;

    const response = await fetch(`${this.baseUrl}/discounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      this.logger.error('Dodo Payments createDiscount failed', {
        status: response.status,
        errorText: errorText.slice(0, 500)
      });
      throw new ExternalServiceError(
        `Dodo Payments could not create coupon "${options.code}" (HTTP ${response.status}). ` +
          'Check the API key has Discounts Write permission and the code is not already used in Dodo.'
      );
    }

    const json = (await response.json()) as any;
    return { discountId: json?.discount_id || '', code: json?.code || options.code.toUpperCase() };
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}
