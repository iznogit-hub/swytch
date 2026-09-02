# Meta App Review: `instagram_content_publish`

## 1. Feature Name & Permission
- **Feature Name:** Instagram Content Publishing & Co-Author Collaboration
- **Permission Requested:** `instagram_content_publish`

## 2. Test User Credentials
- **Account 1 (Owner):** `amber@test.com` / `Test123!` (Instagram: `@amber`)
- **Account 2 (Creator):** `naina_850k@test.com` / `Test123!` (Instagram: `@naina_850k`, 850k followers)

## 3. Step-by-Step Instructions for Meta Reviewer
1. Log in to [loyalties.space](https://loyalties.space) using the credentials:
   - Email: `amber@test.com`
   - Password: `Test123!`
2. Navigate to the **Publisher / Command Center** (`/`).
3. In Step 1 (Intent Bar), write a test announcement:
   `"Welcome to the official Shining Tarot 2026 launch! ✨"`
4. In the destination selection, verify both **Amber (Owner)** and **Naina 850k** are selected, and the **Collab** toggle is enabled.
5. Click **Review & Publish**. The Review Drawer opens displaying the Instagram Reel container preview with co-author tag `@naina_850k`.
6. Click **Publish Selected**.
7. Verify that the success banner displays a valid Media Container ID and published Media ID.
8. Log into Instagram as `@naina_850k` (Tester 2) and verify the Reel appears in the feed with Amber as co-author.

## 4. Use Case That Helps Meta Improve
> **Creator & Brand Co-Author Efficiency:** Amber (brand owner) and Naina (850k creator) previously uploaded identical video files separately, causing duplicate content penalties, inconsistent view tracking, and server bloat. By utilizing `instagram_content_publish` with collaborative co-authorship, a single high-quality Reel is distributed across both audience bases simultaneously. This reduces platform storage redundancies, optimizes graph delivery, and provides a cleaner user experience for followers.

## 5. Screencast Video Script (2-Minute Video)
- **[0:00 - 0:25]**: Introduction to SWYTCH OS interface and connected tester accounts.
- **[0:25 - 0:55]**: Writing intent, selecting co-author `@naina_850k`, and tagging product from `shiningtarot.com`.
- **[0:55 - 1:25]**: Reviewing destination payload in the 2-step drawer and clicking Publish.
- **[1:25 - 2:00]**: Verification on Instagram app showing co-authored Reel published live.
- **Video Path:** `/docs/videos/01_ig_publish.mp4`
