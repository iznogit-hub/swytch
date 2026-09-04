# Meta App Review: `instagram_content_publish`

## 1. Feature Name & Permission
- **Feature Name:** Instagram Content Publishing, Collaborator Co-Authorship & Story Scheduling
- **Permission Requested:** `instagram_content_publish`

## 2. Test User Credentials
- **Account 1 (Store Owner):** `amber@test.com` / `Test123!` (Instagram: `@st33ngy_n33ga`)
- **Account 2 (Creator / Verified Tester):** `naina_850k@test.com` / `Test123!` (Instagram: `@naina_850k`, 850k followers)
- **Staging Instance:** [https://loyalties.space](https://loyalties.space)

---

## 3. Detailed Justification for `instagram_content_publish`

SWYTCH OS centralizes publishing workflows between brand owner Amber and verified creator `@naina_850k`:

1. **Reels Publishing with Collaborator Co-Authorship:**
   - Rather than uploading duplicate video files across multiple accounts, SWYTCH OS uses `instagram_content_publish` with `collaborators: ['naina_850k']`.
   - This creates a unified Instagram Reel distributed simultaneously across both `@st33ngy_n33ga` and `@naina_850k`, eliminating duplicate platform storage and unifying audience reach.

2. **Ephemeral Story Publishing with Link Stickers:**
   - Publishes time-sensitive daily Panchang stories with interactive link stickers leading to verified product catalogs on `shiningtarot.com`.

3. **Catalog Product Tagging:**
   - Seamlessly attaches shoppable product tags (e.g. *78-Card Rider-Waite Tarot Deck*) to published media containers, allowing fans to discover authentic creator merchandise.

---

## 4. Step-by-Step Instructions for Meta Reviewer

1. Log in to [loyalties.space](https://loyalties.space) using `amber@test.com` / `Test123!`.
2. Open the **Command Center / Publisher** (`/`).
3. Enter the test announcement in the Intent Composer:
   `"Full Moon Vedic Reading & 78-Card Tarot Spread with @naina_850k! 🌕✨"`
4. In the destination matrix, enable **Instagram Reel** and check **Co-Author with @naina_850k**.
5. Optionally attach a product tag (*78-Card Tarot Deck*).
6. Click **Review & Preview**. Inspect the rendered mobile preview and publishing parameters.
7. Click **Publish Selected** (or select a scheduled time for automated cron publishing).
8. Verify that the response returns HTTP 200 with container ID and published media ID.
9. Log into Instagram as `@naina_850k` to confirm the co-authored Reel appears live in the creator feed.

---

## 5. Screen Recording Storyboard (Draft Creation → Preview → Scheduling → Confirmation)

- **Frame 1 [0:00 - 0:30] — Draft Creation:**
  Creator composes caption, selects video asset, and toggles collaborator co-authoring with `@naina_850k`.
- **Frame 2 [0:30 - 1:00] — Multi-Destination Preview:**
  Reviewing the exact visual rendering in the 2-step review drawer with tagged product coordinates.
- **Frame 3 [1:00 - 1:30] — Scheduling & Execution:**
  Choosing instant publish or setting future timestamp for the automated `/api/cron/publish-scheduled` worker.
- **Frame 4 [1:30 - 2:00] — Live Instagram Confirmation:**
  Navigating to Instagram app to show the published post live on both profile grids with co-author tags.
- **Video Reference:** `/docs/videos/01_ig_publish.mp4`
