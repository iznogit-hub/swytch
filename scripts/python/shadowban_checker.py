import asyncio
import os
import requests
from dotenv import load_dotenv

load_dotenv()

# We can directly query the Next.js API or Prisma. Since this is an external script, 
# querying the Next.js API is safer than direct DB access in production unless we use Prisma Python.
# We'll use a Next.js cron-like endpoint logic here using raw requests to a new internal API,
# or for simplicity, we assume we can fetch POSTED leads via an endpoint we would create.
# For the sake of this script, we'll mock the DB fetch and focus on the unauthenticated check logic.

# In production, this would query Prisma for: status == 'POSTED' AND updatedAt < (NOW() - 15 minutes)

def fetch_posted_leads():
    """Stub: Fetches POSTED leads older than 15 minutes from the Swytch database."""
    # This would be an internal authenticated API call to Next.js
    # return requests.get(f"{NEXT_APP_URL}/api/internal/posted-leads", headers=...).json()
    return []

def update_lead_status(lead_id, status):
    """Updates the lead status back in the Swytch DB."""
    NEXT_APP_URL = os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
    CRON_SECRET = os.getenv("CRON_SECRET", "swytch_cron_secret_dev")
    
    try:
        requests.post(
            f"{NEXT_APP_URL}/api/outreach/complete", # Reusing the complete endpoint for status updates
            headers={"Authorization": f"Bearer {CRON_SECRET}", "Content-Type": "application/json"},
            json={"leadId": lead_id, "status": status}
        )
        print(f"[Shadowban Checker] Lead {lead_id} marked as {status}")
    except Exception as e:
        print(f"[Shadowban Checker] Error updating lead {lead_id}: {e}")

async def check_shadowban(lead):
    """Performs an unauthenticated GET request to check visibility."""
    url = lead.get("postedCommentUrl")
    draft_reply = lead.get("draftReply", "")
    lead_id = lead.get("id")
    
    if not url:
        return
        
    print(f"[Shadowban Checker] Verifying URL: {url}")
    
    try:
        # Crucial: No cookies, clean headers
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
        }
        
        # We run requests synchronously inside async for simplicity in this loop, 
        # or we could use httpx or aiohttp for true async. 
        # Using requests here is fine if we use asyncio.to_thread, but httpx is better.
        response = requests.get(url, headers=headers, timeout=15)
        
        if response.status_code == 404:
            print(f"[Shadowban Checker] HTTP 404! Lead {lead_id} is SHADOWBANNED or deleted.")
            update_lead_status(lead_id, "SHADOWBANNED")
            return
            
        html = response.text
        
        # Take a unique substring (e.g. first 20 chars of the reply) to check presence in DOM
        unique_substring = draft_reply[:20] if len(draft_reply) > 20 else draft_reply
        
        if unique_substring and unique_substring in html:
            print(f"[Shadowban Checker] Verified! Lead {lead_id} is public.")
            update_lead_status(lead_id, "VERIFIED")
        else:
            print(f"[Shadowban Checker] Text missing from DOM! Lead {lead_id} is SHADOWBANNED.")
            update_lead_status(lead_id, "SHADOWBANNED")
            
    except Exception as e:
        print(f"[Shadowban Checker] Request failed for {url}: {e}")

async def main():
    print("[Shadowban Checker] Starting verification run...")
    leads = fetch_posted_leads()
    
    if not leads:
        print("[Shadowban Checker] No POSTED leads awaiting verification.")
        return
        
    tasks = [check_shadowban(lead) for lead in leads]
    await asyncio.gather(*tasks)
    print("[Shadowban Checker] Run complete.")

if __name__ == "__main__":
    asyncio.run(main())
