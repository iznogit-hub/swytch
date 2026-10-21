import { createHmac, timingSafeEqual } from "crypto";
import type { ShopCurrency } from "@/lib/shop/money";

export function razorpayConfigured(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export function razorpayKeyId(): string | null {
  return process.env.RAZORPAY_KEY_ID?.trim() || null;
}

function secret(): string | null {
  return process.env.RAZORPAY_KEY_SECRET?.trim() || null;
}

export function signaturesMatch(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length === 0 || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** Checkout.js signature: HMAC-SHA256 of `order_id|payment_id` with the key secret. */
export function razorpayCheckoutSignature(orderId: string, paymentId: string, keySecret: string): string {
  return createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
}

/** Webhook signature: HMAC-SHA256 of the raw body with the webhook secret. */
export function razorpayWebhookSignature(rawBody: string, webhookSecret: string): string {
  return createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
}

export function razorpayWebhookValid(rawBody: string, header: string | null, webhookSecret: string): boolean {
  if (!header || !rawBody || !webhookSecret) return false;
  return signaturesMatch(razorpayWebhookSignature(rawBody, webhookSecret), header.trim());
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
  status?: string;
}

export async function createRazorpayOrder(input: {
  shopOrderId: string;
  amountMinor: number;
  currency: ShopCurrency;
}): Promise<{ id: string; amount: number; currency: ShopCurrency } | { error: string }> {
  const keyId = razorpayKeyId();
  const keySecret = secret();
  if (!keyId || !keySecret) return { error: "Razorpay is not open on this desk yet." };
  if (!Number.isInteger(input.amountMinor) || input.amountMinor <= 0) return { error: "Amount refused." };
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: input.amountMinor,
      currency: input.currency,
      receipt: input.shopOrderId.slice(0, 40),
      notes: { shopOrderId: input.shopOrderId },
    }),
  });
  const payload = (await response.json().catch(() => null)) as RazorpayOrder | null;
  if (!response.ok || !payload?.id || payload.amount !== input.amountMinor || payload.currency !== input.currency) {
    return { error: "Razorpay did not open the order." };
  }
  return { id: payload.id, amount: payload.amount, currency: input.currency };
}

export interface RazorpayPayment {
  id?: string;
  order_id?: string;
  amount?: number;
  currency?: string;
  status?: string;
  notes?: { shopOrderId?: string };
}

export async function fetchRazorpayPayment(paymentId: string): Promise<RazorpayPayment | null> {
  const keyId = razorpayKeyId();
  const keySecret = secret();
  if (!keyId || !keySecret || !/^pay_[A-Za-z0-9]+$/.test(paymentId)) return null;
  const response = await fetch(`https://api.razorpay.com/v1/payments/${paymentId}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}` },
    cache: "no-store",
  });
  if (!response.ok) return null;
  return (await response.json().catch(() => null)) as RazorpayPayment | null;
}

export function checkoutSignatureValid(orderId: string, paymentId: string, signature: string): boolean {
  const keySecret = secret();
  if (!keySecret || !/^order_[A-Za-z0-9]+$/.test(orderId) || !/^pay_[A-Za-z0-9]+$/.test(paymentId)) return false;
  return signaturesMatch(razorpayCheckoutSignature(orderId, paymentId, keySecret), signature.trim());
}
