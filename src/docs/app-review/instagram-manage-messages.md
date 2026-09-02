# Meta App Review: `instagram_manage_messages` (Comment-to-DM)

## 1. Feature Name & Permission
- **Feature Name:** Automated Comment-to-DM Response with 24h Legal Guard
- **Permission Requested:** `instagram_manage_messages`

## 2. Test User Credentials
- **Account 1 (Owner):** `amber@test.com` / `Test123!` (Instagram: `@amber`)
- **Account 2 (Creator):** `naina_850k@test.com` / `Test123!` (Instagram: `@naina_850k`)

## 3. Step-by-Step Instructions for Meta Reviewer
1. Log in to [loyalties.space](https://loyalties.space) as `amber@test.com`.
2. Navigate to **Engagement Inbox** (`/engagement`).
3. Open any active Instagram Reel and leave a test comment from a personal account: `"link please"`.
4. Within 1.2 seconds, verify that an automated DM is received containing:
   `"Hey {username}! Here is your exclusive link: https://shiningtarot.com/vip (Reply STOP to unsubscribe)"`.
5. Post a second comment from the same user: `"price please"`.
6. Verify that **NO second DM is sent**, honoring our strict **24-hour cooldown policy**.
7. Reply with the keyword `"STOP"` in the DM thread.
8. Verify the user is permanently added to the blocklist in `/engagement` and receives no further automated messages.

## 4. Use Case That Helps Meta Improve
> **Spam Reduction & Trust:** Creator `@naina_850k` (850k followers) receives over 500 "link" inquiries per post. Manual copy-paste responses are prone to human error, account action blocks, and spam reports. Our system strictly enforces a **24-hour rate limit per commenter**, an **instant STOP opt-out mechanism**, and a **non-aggressive spam filter** (ensuring genuine criticism is not hidden). This elevates DM quality, minimizes user reports, and aligns with Meta's customer satisfaction standards.

## 5. Screencast Video Script
- **[0:00 - 0:30]**: Reviewing automated keyword triggers (`"link"`, `"price"`, `"info"`) and opt-out rules.
- **[0:30 - 1:00]**: Live demonstration of leaving a comment on `@naina_850k`'s Reel and receiving the single automated DM.
- **[1:00 - 1:30]**: Testing 24h cooldown prevention on duplicate comments.
- **[1:30 - 2:00]**: Testing `"STOP"` keyword unsubscribe and blocklist persistence.
- **Video Path:** `/docs/videos/04_comment_to_dm.mp4`
