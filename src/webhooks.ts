/**
 * Verifies a moreflow webhook delivery (Standard Webhooks: https://www.standardwebhooks.com).
 *
 * Signed content is `webhook-id.webhook-timestamp.rawBody`, HMAC-SHA256 keyed
 * with the base64-decoded secret after `whsec_`. `webhook-signature` holds one
 * or more space-separated `v1,<base64>` values (one per active secret during a
 * rotation overlap). Web Crypto only, so it runs in Node.js 18+, Deno, Bun,
 * and edge runtimes. Verify the raw body before parsing it as JSON.
 */

export type WebhookHeaders =
  | Headers
  | Readonly<Record<string, string | readonly string[] | undefined>>;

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

export const WEBHOOK_TOLERANCE_SECONDS = 300;

function header(headers: WebhookHeaders, name: string): string | undefined {
  if (typeof (headers as Headers).get === 'function') return (headers as Headers).get(name) ?? undefined;
  const record = headers as Readonly<Record<string, string | readonly string[] | undefined>>;
  const key = Object.keys(record).find((candidate) => candidate.toLowerCase() === name);
  const value = key === undefined ? undefined : record[key];
  return typeof value === 'string' ? value : value?.[0];
}

function base64Bytes(value: string): Uint8Array<ArrayBuffer> {
  // Secrets issued before 2026-11 use the URL-safe alphabet; both decode to the same key.
  const normalized = value.replace(/-/gu, '+').replace(/_/gu, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function constantTimeEqual(left: Uint8Array, right: Uint8Array) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= (left[index] ?? 0) ^ (right[index] ?? 0);
  return difference === 0;
}

async function hmacSha256(key: Uint8Array<ArrayBuffer>, content: Uint8Array<ArrayBuffer>) {
  const cryptoKey = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, content));
}

/** Resolves true only for an authentic, fresh delivery. Never throws on malformed input. */
export async function verifyWebhook(input: VerifyWebhookInput): Promise<boolean> {
  const id = header(input.headers, 'webhook-id');
  const timestamp = header(input.headers, 'webhook-timestamp');
  const signatureHeader = header(input.headers, 'webhook-signature');
  if (!id || !timestamp || !/^\d{1,12}$/u.test(timestamp) || !signatureHeader) return false;
  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - Number(timestamp)) > (input.toleranceSeconds ?? WEBHOOK_TOLERANCE_SECONDS)) return false;

  let received: Uint8Array[];
  let keys: Uint8Array<ArrayBuffer>[];
  try {
    received = signatureHeader
      .split(' ')
      .filter((part) => part.startsWith('v1,'))
      .map((part) => base64Bytes(part.slice(3)));
    keys = (typeof input.secret === 'string' ? [input.secret] : [...input.secret]).map((secret) =>
      base64Bytes(secret.startsWith('whsec_') ? secret.slice('whsec_'.length) : secret)
    );
  } catch {
    return false;
  }
  if (received.length === 0 || keys.length === 0) return false;

  const encoder = new TextEncoder();
  const body = typeof input.payload === 'string' ? encoder.encode(input.payload) : input.payload;
  const prefix = encoder.encode(`${id}.${timestamp}.`);
  const content = new Uint8Array(prefix.length + body.length);
  content.set(prefix);
  content.set(body, prefix.length);

  let verified = false;
  for (const key of keys) {
    const expected = await hmacSha256(key, content);
    for (const signature of received) verified = constantTimeEqual(expected, signature) || verified;
  }
  return verified;
}
