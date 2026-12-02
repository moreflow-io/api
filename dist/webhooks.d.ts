/**
 * Verifies a moreflow webhook delivery (Standard Webhooks: https://www.standardwebhooks.com).
 *
 * Signed content is `webhook-id.webhook-timestamp.rawBody`, HMAC-SHA256 keyed
 * with the base64-decoded secret after `whsec_`. `webhook-signature` holds one
 * or more space-separated `v1,<base64>` values (one per active secret during a
 * rotation overlap). Web Crypto only, so it runs in Node.js 18+, Deno, Bun,
 * and edge runtimes. Verify the raw body before parsing it as JSON.
 */
export type WebhookHeaders = Headers | Readonly<Record<string, string | readonly string[] | undefined>>;
export type VerifyWebhookInput = {
    /** The exact raw request body. */
    payload: string | Uint8Array;
    headers: WebhookHeaders;
    /** The endpoint's signing secret (`whsec_...`); pass two during a rotation overlap. */
    secret: string | readonly string[];
    /** Allowed clock skew in seconds; defaults to 300. */
    toleranceSeconds?: number;
    /** The current time in Unix seconds; defaults to now. */
    nowSeconds?: number;
};
export declare const WEBHOOK_TOLERANCE_SECONDS = 300;
/** Resolves true only for an authentic, fresh delivery. Never throws on malformed input. */
export declare function verifyWebhook(input: VerifyWebhookInput): Promise<boolean>;
