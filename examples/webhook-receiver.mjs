// Receives moreflow webhooks with Node.js only:
//   npm install @moreflow/api
//   MOREFLOW_WEBHOOK_SECRET=whsec_... node webhook-receiver.mjs
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { verifyWebhook } from '@moreflow/api';

const maxBodyBytes = 1024 * 1024;

export function createWebhookServer({ secret, onEvent }) {
  // Retries repeat the id. Keep handled ids in your database when you run more than one process.
  const handled = new Set();
  return createServer(async (request, response) => {
    const reply = (status) => response.writeHead(status).end();
    try {
      if (request.method !== 'POST') return reply(405);
      const chunks = [];
      let size = 0;
      for await (const chunk of request) {
        size += chunk.length;
        if (size > maxBodyBytes) return reply(413);
        chunks.push(chunk);
      }
      // Verify the raw bytes, before any JSON parsing.
      const payload = Buffer.concat(chunks);
      if (!(await verifyWebhook({ payload, headers: request.headers, secret }))) return reply(401);
      const id = String(request.headers['webhook-id']);
      if (!handled.has(id)) {
        await onEvent(JSON.parse(payload.toString('utf8')));
        handled.add(id);
      }
      return reply(204);
    } catch (error) {
      console.error(error);
      return reply(500); // moreflow sends the event again.
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const secret = process.env.MOREFLOW_WEBHOOK_SECRET;
  if (!secret) throw new Error('Set MOREFLOW_WEBHOOK_SECRET to the signing secret of your endpoint.');
  createWebhookServer({ secret, onEvent: (event) => console.log(event.type, event) }).listen(3000);
}
