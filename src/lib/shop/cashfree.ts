import { createHmac, timingSafeEqual } from "crypto";
import { majorToMinor, minorToMajor, type ShopCurrency } from "@/lib/shop/money";

export function cashfreeMode(): "sandbox" | "production" {
  return process.env.CASHFREE_ENV === "production" ? "production" : "sandbox";
}

export function cashfreeBase(): string {
  return cashfreeMode() === "production" ? "https://api.cashfree.com" : "https://sandbox.cashfree.com";
}

export function cashfreeConfigured(): boolean {
  return Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
}

export function cashfreeSignatureValid(rawBody: string, timestamp: string, signature: string, secret: string): boolean {
  if (!rawBody || !timestamp || !signature || !secret) return false;
  const expected = createHmac("sha256", secret).update(timestamp + rawBody).digest("base64");
  const left = Buffer.from(expected);
  const right = Buffer.from(signature);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** Cashfree sends unix seconds. Reject anything more than ten minutes off. */
export function cashfreeTimestampFresh(timestamp: string, nowMs = Date.now()): boolean {
  if (!/^\d{10,13}$/.test(timestamp)) return false;
  const numeric = Number(timestamp);
  const ms = timestamp.length > 10 ? numeric : numeric * 1000;
  return Math.abs(nowMs - ms) <= 10 * 60 * 1000;
}

function headers(): Record<string, string> | null {
  const appId = process.env.CASHFREE_APP_ID;
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!appId || !secret) return null;
  return {
    "Content-Type": "application/json",
    "x-api-version": "2023-08-01",
    "x-client-id": appId,
    "x-client-secret": secret,
  };
}

export async function createCashfreeOrder(input: {
  orderId: string;
  amountMinor: number;
  email: string;
  name: string;
  phone: string;
  customerId: string;
  returnUrl: string;
}): Promise<{ paymentSessionId: string } | { error: string }> {
  const auth = headers();
  if (!auth) return { error: "Cashfree is not open on this desk yet." };
  const response = await fetch(`${cashfreeBase()}/pg/orders`, {
    method: "POST",
    headers: auth,
    body: JSON.stringify({
      order_id: input.orderId,
      order_amount: Number(minorToMajor(input.amountMinor)),
      order_currency: "INR",
      customer_details: {
        customer_id: input.customerId,
        customer_email: input.email,
        customer_phone: input.phone,
        customer_name: input.name.slice(0, 80) || "Reader",
      },
      order_meta: { return_url: input.returnUrl },
    }),
  });
  const payload = (await response.json().catch(() => null)) as { payment_session_id?: string; message?: string } | null;
  if (!response.ok || !payload?.payment_session_id) {
    return { error: "Cashfree did not open the order." };
  }
  return { paymentSessionId: payload.payment_session_id };
}

export async function fetchCashfreeOrder(orderId: string): Promise<{ status: string; currency: ShopCurrency; amountMinor: number } | null> {
  const auth = headers();
  if (!auth || !/^[A-Za-z0-9_-]{8,64}$/.test(orderId)) return null;
  const response = await fetch(`${cashfreeBase()}/pg/orders/${orderId}`, { headers: auth, cache: "no-store" });
  if (!response.ok) return null;
  const payload = (await response.json().catch(() => null)) as {
    order_status?: string;
    order_currency?: string;
    order_amount?: number | string;
  } | null;
  if (!payload?.order_status || payload.order_currency !== "INR") return null;
  const amountMinor = majorToMinor(payload.order_amount ?? "");
  if (amountMinor == null) return null;
  return { status: payload.order_status, currency: "INR", amountMinor };
}
