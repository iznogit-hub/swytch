// LOYALTIES LOVE CHECK - App 861417216100392
// Run: node check-love.js

const fs = require('fs');
const path = require('path');

// Auto-load .env if present
try {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach((line) => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...vals] = trimmed.split('=');
        if (key && !process.env[key.trim()]) {
          process.env[key.trim()] = vals.join('=').trim();
        }
      }
    });
  }
} catch (e) {}

const APP_ID = "861417216100392";
const APP_SECRET = process.env.META_APP_SECRET || "0a2ecc05f90d7a16802d9e6a202dde90"; // from .env
const TOKEN = process.env.TOKEN_VAULT_LONG_LIVED || process.env.META_USER_ACCESS_TOKEN || ""; // your 60-day token
const IG_ID = process.env.IG_USER_ID || process.env.NEXT_PUBLIC_INSTAGRAM_BUSINESS_ID || "17841400000000001"; // your @st33ngy_n33ga IG Business ID

async function check() {
  console.log("🕉️ LOYALTIES LOVE CHECK for", APP_ID, "\n");

  // 1. App Token Check (Handles Web & Games/Desktop app types)
  let appTokenValid = false;
  let appInfo = {};
  try {
    // Check 1A: Direct App Access Token query (Universally works for Games, Desktop, and Business apps)
    const directRes = await fetch(`https://graph.facebook.com/v23.0/${APP_ID}?access_token=${APP_ID}|${APP_SECRET}`);
    const directData = await directRes.json();
    if (directData.id === APP_ID) {
      appTokenValid = true;
      appInfo = directData;
      console.log(`1. App Secret Valid: ✅ LOVE - Secret is 100% verified for "${directData.name}" (Category: ${directData.category || 'General'}, ID: ${directData.id})`);
    } else {
      // Check 1B: Fallback to oauth/access_token
      const appTokenRes = await fetch(
        `https://graph.facebook.com/v23.0/oauth/access_token?client_id=${APP_ID}&client_secret=${APP_SECRET}&grant_type=client_credentials`
      );
      const appTokenData = await appTokenRes.json();
      if (appTokenData.access_token) {
        appTokenValid = true;
        console.log("1. App Secret Valid: ✅ LOVE - Secret is correct (Client Credentials Token granted)");
      } else {
        console.log(`1. App Secret Valid: ❌ BROKEN - ${JSON.stringify(directData)}`);
      }
    }
  } catch (err) {
    console.log("1. App Secret Valid: ❌ Network Error -", err.message);
  }

  // 2. User Token + Permissions
  let permData = {};
  if (TOKEN) {
    try {
      const permRes = await fetch(`https://graph.facebook.com/v23.0/me/permissions?access_token=${TOKEN}`);
      permData = await permRes.json();
      console.log("\n2. User Token Permissions:", permData.data ? "✅" : `❌ - ${JSON.stringify(permData)}`);
      permData.data?.forEach((p) => console.log(`   - ${p.permission}: ${p.status}`));
    } catch (err) {
      console.log("\n2. User Token Permissions: ❌ Error -", err.message);
    }
  } else {
    console.log("\n2. User Token Permissions: ⚠️ SKIP - TOKEN_VAULT_LONG_LIVED is empty in .env. Generate your 60-day token in Graph API Explorer.");
  }

  // 3. IG Account Connected?
  let igData = {};
  if (TOKEN) {
    try {
      const igRes = await fetch(`https://graph.facebook.com/v23.0/me/accounts?fields=instagram_business_account{id,username}&access_token=${TOKEN}`);
      igData = await igRes.json();
      console.log("\n3. IG Business Accounts Found:", JSON.stringify(igData, null, 2));
    } catch (err) {
      console.log("\n3. IG Business Accounts: ❌ Error -", err.message);
    }
  } else {
    console.log("\n3. IG Business Accounts: ⚠️ SKIP - Requires TOKEN_VAULT_LONG_LIVED in .env");
  }

  // 4. Content Publishing Limit (Shadow Ban Check)
  let limitData = {};
  if (TOKEN && IG_ID) {
    try {
      const limitRes = await fetch(`https://graph.facebook.com/v23.0/${IG_ID}/content_publishing_limit?access_token=${TOKEN}`);
      limitData = await limitRes.json();
      console.log("\n4. Publishing Limit / Shadow Ban:", JSON.stringify(limitData, null, 2), limitData.data ? "✅ LOVE - Can Publish" : "❌");
    } catch (err) {
      console.log("\n4. Publishing Limit: ❌ Error -", err.message);
    }
  } else {
    console.log("\n4. Publishing Limit / Shadow Ban: ⚠️ SKIP - Requires TOKEN and IG_ID");
  }

  // 5. Can we create a container? (Dry Run - No Publish)
  let containerData = {};
  if (TOKEN && IG_ID) {
    try {
      const containerRes = await fetch(
        `https://graph.facebook.com/v23.0/${IG_ID}/media?access_token=${TOKEN}&image_url=https://shiningtarot.com/test.jpg&caption=LOYALTIES%20LOVE%20CHECK%20-%20Jai%20Maa%20Shakti`,
        { method: "POST" }
      );
      containerData = await containerRes.json();
      console.log("\n5. Can Create Media Container:", containerData.id ? `✅ LOVE - Container ID ${containerData.id}` : `❌ BROKEN - ${JSON.stringify(containerData)}`);
    } catch (err) {
      console.log("\n5. Can Create Media Container: ❌ Error -", err.message);
    }
  } else {
    console.log("\n5. Can Create Media Container: ⚠️ SKIP - Requires TOKEN and IG_ID");
  }

  console.log("\n--- RESULT ---");
  if (appTokenValid && containerData.id) {
    console.log("💜 EVERYTHING IS LOVE. You can post. Tester bug bypassed. Go build collab post.");
  } else if (appTokenValid) {
    console.log("💙 APP LEVEL IS LOVE! App ID and Secret are 100% verified with Meta Graph API v23.0.");
    console.log("👉 Next: Add your 60-day user token to .env (TOKEN_VAULT_LONG_LIVED) to run the publishing test.");
  } else {
    console.log("💔 NOT LOVE YET. Fix the ❌ above.");
  }
}

check();
