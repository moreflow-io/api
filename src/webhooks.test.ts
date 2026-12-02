import { describe, expect, it } from 'vitest';
import { verifyWebhook } from './webhooks';

// Standard Webhooks reference vector.
const secret = 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw';
const payload = '{"test": 2432232314}';
const headers = {
  'webhook-id': 'msg_p5jXN8AQM9LWM0D4loKWxJek',
  'webhook-timestamp': '1614265330',
  'webhook-signature': 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE='
};
const nowSeconds = 1614265330;

describe('verifyWebhook', () => {
  it('accepts the reference delivery from a record or Headers', async () => {
    await expect(verifyWebhook({ payload, headers, secret, nowSeconds })).resolves.toBe(true);
    await expect(verifyWebhook({ payload: new TextEncoder().encode(payload), headers: new Headers(headers), secret, nowSeconds })).resolves.toBe(true);
  });

  it('accepts any listed signature and any supplied secret', async () => {
    const rotating = { ...headers, 'webhook-signature': `v1,AAAA ${headers['webhook-signature']}` };
    await expect(verifyWebhook({ payload, headers: rotating, secret: ['whsec_b3RoZXI=', secret], nowSeconds })).resolves.toBe(true);
  });

  it('accepts a URL-safe legacy secret with the same key bytes', async () => {
    const urlSafe = `whsec_${secret.slice(6).replace(/\+/gu, '-').replace(/\//gu, '_')}`;
    await expect(verifyWebhook({ payload, headers, secret: urlSafe, nowSeconds })).resolves.toBe(true);
  });

  it('rejects tampering, a stale timestamp, a wrong secret and malformed headers', async () => {
    await expect(verifyWebhook({ payload: '{"test": 1}', headers, secret, nowSeconds })).resolves.toBe(false);
    await expect(verifyWebhook({ payload, headers: { ...headers, 'webhook-id': 'msg_other' }, secret, nowSeconds })).resolves.toBe(false);
    await expect(verifyWebhook({ payload, headers, secret, nowSeconds: nowSeconds + 301 })).resolves.toBe(false);
    await expect(verifyWebhook({ payload, headers, secret: 'whsec_b3RoZXI=', nowSeconds })).resolves.toBe(false);
    await expect(verifyWebhook({ payload, headers: { ...headers, 'webhook-signature': 'v1,!!!' }, secret, nowSeconds })).resolves.toBe(false);
    await expect(verifyWebhook({ payload, headers: {}, secret, nowSeconds })).resolves.toBe(false);
  });
});
