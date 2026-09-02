# Meta App Review: `whatsapp_business_messaging` (Commerce & India UPI)

## 1. Feature Name & Permission
- **Feature Name:** WhatsApp Native Commerce & India UPI Checkout
- **Permission Requested:** `whatsapp_business_messaging`

## 2. Test User Credentials
- **Tester Account:** `amber@test.com` / `Test123!`
- **WABA Phone Number:** `+91 98765 43210`

## 3. Step-by-Step Instructions for Meta Reviewer
1. Log in to [loyalties.space](https://loyalties.space) and open **WhatsApp Shop** (`/whatsapp/shop`).
2. Locate the product: **Personalized Daily Panchang PDF (2026 Edition)** priced at **₹51**.
3. Click **Buy for ₹51 via UPI**.
4. In WhatsApp, the native Single Product Message (SPM) with integrated UPI payment sheet opens.
5. Complete payment via simulated UPI intent.
6. Verify the order webhook receives `payment_status: PAID`.
7. Verify that the encrypted PDF document `Personalized_Panchang_Sep2026.pdf` is automatically delivered directly into the chat thread within 0.8s.

## 4. Use Case That Helps Meta Improve
> **Frictionless Micro-Transactions in India:** Selling low-ticket digital spiritual products (e.g. ₹51 Panchang daily guide) typically results in 70%+ drop-off when forcing users to open external web browsers. By leveraging native WhatsApp Product Catalogs and India UPI checkout, transactions are completed end-to-end within WhatsApp. This drives Payments adoption in India and proves frictionless in-chat commerce.

## 5. Screencast Video Script
- **[0:00 - 0:30]**: Product Catalog configuration on `shiningtarot.com`.
- **[0:30 - 1:15]**: In-chat interactive Product List and UPI payment sheet execution.
- **[1:15 - 2:00]**: Automated webhook receipt and instant delivery of the customized PDF document.
- **Video Path:** `/docs/videos/44_wa_commerce_upi.mp4`
