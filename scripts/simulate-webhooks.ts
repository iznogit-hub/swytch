// scripts/simulate-webhooks.ts
import crypto from 'crypto';

const APP_SECRET = process.env.META_APP_SECRET || '0a2ecc05f90d7a16802d9e6a202dde90';
const BASE_URL = 'http://localhost:3000';

async function sendWebhook(endpoint: string, payload: any) {
  const body = JSON.stringify(payload);
  const signature = 'sha256=' + crypto.createHmac('sha256', APP_SECRET).update(body).digest('hex');

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-hub-signature-256': signature,
    },
    body,
  });

  const data = await res.json();
  console.log(`[${endpoint}] Status: ${res.status} | Output:`, data);
}

async function runSimulation() {
  console.log('--- Simulating Instagram Comment Event ---');
  await sendWebhook('/api/webhook/instagram', {
    object: 'instagram',
    entry: [{
      id: '861417216100392',
      time: Date.now(),
      changes: [{
        field: 'comments',
        value: { id: `comment_${Date.now()}`, text: 'Price please!', from: { id: 'cust_902' } }
      }]
    }]
  });

  console.log('--- Simulating WhatsApp Cloud API Message ---');
  await sendWebhook('/api/webhook/whatsapp', {
    object: 'whatsapp_business_account',
    entry: [{
      id: 'wa_acc_1029',
      changes: [{
        field: 'messages',
        value: {
          messaging_product: 'whatsapp',
          metadata: { display_phone_number: '1234567890', phone_number_id: 'pn_102' },
          messages: [{ id: `wamid_${Date.now()}`, from: '919876543210', type: 'text', text: { body: 'Tarot reading' } }]
        }
      }]
    }]
  });
}

runSimulation().catch(console.error);
