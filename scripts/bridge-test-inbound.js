require('dotenv').config();
const fs = require('fs');
const path = require('path');

const bridgeUrl = 'http://localhost:3001/api/bridge/shining-tarot';

async function runTests() {
  console.log("BRIDGE_SECRET_SET:", !!process.env.SHINING_TAROT_BRIDGE_SECRET);
  console.log("WEBHOOK_URL:", process.env.SHINING_TAROT_WEBHOOK_URL);

  if (!process.env.SHINING_TAROT_BRIDGE_SECRET || !process.env.SHINING_TAROT_WEBHOOK_URL) {
    console.error("FAIL: Missing ENV variables.");
    process.exit(1);
  }

  console.log("\n--- Test 1: Verify 401 protection ---");
  const t1Res = await fetch(bridgeUrl, {
    method: 'POST',
    headers: { 'x-bridge-secret': 'wrong_secret', 'Content-Type': 'application/json' },
    body: JSON.stringify({ event: 'test' })
  }).catch(() => null);

  if (!t1Res) {
    console.error("Failed to connect to " + bridgeUrl + ". Is the server running?");
    process.exit(1);
  }

  const t1Status = t1Res.status;
  const t1Body = await t1Res.text();
  console.log("Test1 STATUS", t1Status);
  console.log("Test1 BODY", t1Body);

  console.log("\n--- Test 2: Verify real payload + idempotency ---");
  const realPayload = {
    event: 'daily_card_generated',
    data: {
      cardName: 'The Fool',
      cardImageUrl: 'https://shiningtarot.com/cards/major-00-fool.png',
      nakshatra: 'Ashwini',
      tithi: 'Shukla Pratipada',
      panchangText: 'live bridge test from swytch side',
      date: new Date().toISOString()
    },
    timestamp: new Date().toISOString(),
    idempotencyKey: `swytch-test-${Date.now()}`
  };

  const t2Res1 = await fetch(bridgeUrl, {
    method: 'POST',
    headers: { 'x-bridge-secret': process.env.SHINING_TAROT_BRIDGE_SECRET, 'Content-Type': 'application/json' },
    body: JSON.stringify(realPayload)
  });
  const t2Body1 = await t2Res1.text();
  console.log("Test2 first call STATUS", t2Res1.status);
  console.log("Test2 first call BODY", t2Body1);

  // Check history
  const historyPath = path.join(process.cwd(), 'data', 'dispatch_history.json');
  if (fs.existsSync(historyPath)) {
    const history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
    const entry = history.find(h => h.idempotencyKey === realPayload.idempotencyKey);
    console.log("Logged history entry:", entry);
    console.log("VALUES_MATCH_CHECK:", entry && entry.idempotencyKey === realPayload.idempotencyKey && entry.event === realPayload.event);
  } else {
    console.log("VALUES_MATCH_CHECK: false (dispatch_history.json not found)");
  }

  const t2Res2 = await fetch(bridgeUrl, {
    method: 'POST',
    headers: { 'x-bridge-secret': process.env.SHINING_TAROT_BRIDGE_SECRET, 'Content-Type': 'application/json' },
    body: JSON.stringify(realPayload)
  });
  const t2Body2 = await t2Res2.text();
  console.log("Test2 second call STATUS", t2Res2.status);
  console.log("Test2 second call BODY", t2Body2);

  console.log("\n--- Test 3: Reverse webhook (SWYTCH -> Shining Tarot) ---");
  const reversePayload = {
    event: 'ig_comment_free_tarot',
    data: { commentId: 'test_comment', fromUsername: 'tester', text: 'free tarot', mediaId: 'test_media' },
    timestamp: new Date().toISOString(),
    idempotencyKey: `swytch-test-reverse-${Date.now()}`
  };
  const t3Res = await fetch(process.env.SHINING_TAROT_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'x-bridge-secret': process.env.SHINING_TAROT_BRIDGE_SECRET, 'Content-Type': 'application/json' },
    body: JSON.stringify(reversePayload)
  }).catch(() => null);

  if (t3Res) {
    console.log("Test3 reverse webhook STATUS", t3Res.status);
  } else {
    console.log("Test3 reverse webhook STATUS Failed to connect (Shining Tarot may not be running locally)");
  }
}

runTests();
