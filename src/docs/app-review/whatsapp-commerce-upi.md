# Meta App Review: `whatsapp_business_messaging` (Commerce & India UPI Payments)

## 1. Feature Name & Permission
- **Feature Name:** WhatsApp In-Chat Commerce, Interactive Catalogs (SPM/MPM) & India UPI Checkout
- **Permission Requested:** `whatsapp_business_messaging`

## 2. Test User Credentials
- **Tester Account:** `amber@test.com` / `Test123!`
- **WABA Sandbox Phone Number:** `+91 98765 43210`
- **Catalog ID:** `cat_tarot_01`

---

## 3. Detailed Justification for `whatsapp_business_messaging`

1. **Transactional Order Summaries & Digital Fulfillment:**
   - Customers purchasing digital spiritual guides (e.g. *Personalized Daily Panchang PDF ₹51*) receive instant in-chat order confirmations and automated document downloads without navigating away to an external web browser.

2. **Native Catalog Interactive Messages (SPM & MPM):**
   - Single-Product Messages (`spm`) allow fans to view product details, pricing in INR, and inventory status natively.
   - Multi-Product Messages (`mpm`) present categorized sections (e.g., Tarot Decks, Crystal Sets) for convenient browsing.

3. **In-Chat India UPI Payment Integration:**
   - Generates structured `order_details` payment sheets compliant with the WhatsApp India Payments spec.
   - Customers pay seamlessly via Google Pay, PhonePe, or Paytm UPI handles, drastically reducing checkout abandonment.

4. **Strict WhatsApp Business Policy & Anti-Spam Compliance:**
   - **Zero Unsolicited Outbound Messaging:** Messages are only initiated upon explicit user opt-in or customer-initiated inquiries.
   - **Customer Service Window (CSW):** Enforces Meta's 24-hour window. Outside the window, free-form text is disabled and only pre-approved Meta utility/marketing templates are permitted.
   - **Unsubscribe Handling:** Every broadcast includes opt-out instructions (`Reply STOP`).

---

## 4. Step-by-Step Instructions for Meta Reviewer

1. Log in to [loyalties.space](https://loyalties.space) and navigate to **WhatsApp Shop** (`/whatsapp/shop`).
2. Select the product **Personalized Daily Panchang PDF (2026 Edition)** priced at **₹51**.
3. Click **Buy for ₹51 via UPI**.
4. In WhatsApp, verify the incoming interactive Single Product Message with native **Review & Pay** CTA.
5. Tap **Review & Pay** to inspect the structured UPI sheet (`currency: INR`, total amount `5100` paise).
6. Complete payment in test mode.
7. Confirm that the encrypted PDF document is automatically delivered into the chat within **< 1 second**.

---

## 5. Screencast Video Script

- **[0:00 - 0:30]**: Product catalog configuration and opt-in consent flow on `shiningtarot.com`.
- **[0:30 - 1:15]**: In-chat interactive Product List (MPM) and UPI payment sheet execution.
- **[1:15 - 2:00]**: Transaction webhook confirmation and instantaneous in-chat delivery of the purchased PDF guide.
- **Video Reference:** `/docs/videos/44_wa_commerce_upi.mp4`
