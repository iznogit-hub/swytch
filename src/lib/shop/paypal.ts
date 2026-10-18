import { majorToMinor, minorToMajor, type ShopCurrency } from "@/lib/shop/money";

export function paypalMode(): "sandbox" | "production" {
  return process.env.PAYPAL_ENV === "production" ? "production" : "sandbox";
}

export function paypalBase(): string {
  return paypalMode() === "production" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";
}

export function paypalConfigured(): boolean {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string | null> {
  const id = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) return null;
  if (cachedToken && cachedToken.expiresAt > Date.now() + 30_000) return cachedToken.value;
  const response = await fetch(`${paypalBase()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!response.ok) return null;
  const payload = (await response.json().catch(() => null)) as { access_token?: string; expires_in?: number } | null;
  if (!payload?.access_token) return null;
  cachedToken = { value: payload.access_token, expiresAt: Date.now() + (payload.expires_in ?? 300) * 1000 };
  return payload.access_token;
}

export function isPaypalHttpsHost(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "paypal.com" || url.hostname.endsWith(".paypal.com"));
  } catch {
    return false;
  }
}

export function paypalVerifyBody(headerList: Headers, event: unknown, webhookId: string): Record<string, unknown> | null {
  const certUrl = headerList.get("paypal-cert-url") || "";
  const body = {
    auth_algo: headerList.get("paypal-auth-algo") || "",
    cert_url: certUrl,
    transmission_id: headerList.get("paypal-transmission-id") || "",
    transmission_sig: headerList.get("paypal-transmission-sig") || "",
    transmission_time: headerList.get("paypal-transmission-time") || "",
    webhook_id: webhookId,
    webhook_event: event,
  };
  if (!body.auth_algo || !body.transmission_id || !body.transmission_sig || !body.transmission_time || !webhookId) return null;
  if (!isPaypalHttpsHost(certUrl)) return null;
  return body;
}

interface PaypalOrder {
  id?: string;
  status?: string;
  links?: { href?: string; rel?: string }[];
  purchase_units?: {
    custom_id?: string;
    payments?: { captures?: { id?: string; status?: string; amount?: { currency_code?: string; value?: string } }[] };
  }[];
}

export async function createPaypalOrder(input: {
  shopOrderId: string;
  amountMinor: number;
  description: string;
  returnUrl: string;
  cancelUrl: string;
}): Promise<{ id: string; approveUrl: string } | { error: string }> {
  const token = await accessToken();
  if (!token) return { error: "PayPal is not open on this desk yet." };
  const response = await fetch(`${paypalBase()}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          custom_id: input.shopOrderId,
          description: input.description.slice(0, 120),
          amount: { currency_code: "USD", value: minorToMajor(input.amountMinor) },
        },
      ],
      application_context: {
        return_url: input.returnUrl,
        cancel_url: input.cancelUrl,
        user_action: "PAY_NOW",
        shipping_preference: "NO_SHIPPING",
      },
    }),
  });
  const payload = (await response.json().catch(() => null)) as PaypalOrder | null;
  const approve = payload?.links?.find((link) => link.rel === "payer-action" || link.rel === "approve")?.href;
  if (!response.ok || !payload?.id || !approve || !isPaypalHttpsHost(approve)) {
    return { error: "PayPal did not open the order." };
  }
  return { id: payload.id, approveUrl: approve };
}

export function readPaypalAmount(order: PaypalOrder): { currency: ShopCurrency; amountMinor: number; captureId: string | null; customId: string | null } | null {
  const unit = order.purchase_units?.[0];
  const capture = unit?.payments?.captures?.find((item) => item.status === "COMPLETED") ?? unit?.payments?.captures?.[0];
  const amountMinor = majorToMinor(capture?.amount?.value ?? "");
  if (capture?.amount?.currency_code !== "USD" || amountMinor == null) return null;
  return { currency: "USD", amountMinor, captureId: capture?.id ?? null, customId: unit?.custom_id ?? null };
}

export async function fetchPaypalOrder(paypalOrderId: string): Promise<PaypalOrder | null> {
  const token = await accessToken();
  if (!token || !/^[A-Z0-9]+$/i.test(paypalOrderId)) return null;
  const response = await fetch(`${paypalBase()}/v2/checkout/orders/${paypalOrderId}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return null;
  return (await response.json().catch(() => null)) as PaypalOrder | null;
}

export async function capturePaypalOrder(paypalOrderId: string): Promise<PaypalOrder | null> {
  const token = await accessToken();
  if (!token || !/^[A-Z0-9]+$/i.test(paypalOrderId)) return null;
  const response = await fetch(`${paypalBase()}/v2/checkout/orders/${paypalOrderId}/capture`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  const payload = (await response.json().catch(() => null)) as PaypalOrder | { name?: string; details?: { issue?: string }[] } | null;
  if (response.ok) return payload as PaypalOrder;
  const already = payload && "details" in payload && payload.details?.some((detail) => detail.issue === "ORDER_ALREADY_CAPTURED");
  if (already) return fetchPaypalOrder(paypalOrderId);
  return null;
}

export async function paypalWebhookVerified(headerList: Headers, rawBody: string): Promise<unknown | null> {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId) return null;
  let event: unknown;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return null;
  }
  const body = paypalVerifyBody(headerList, event, webhookId);
  const token = await accessToken();
  if (!body || !token) return null;
  const response = await fetch(`${paypalBase()}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload = (await response.json().catch(() => null)) as { verification_status?: string } | null;
  if (!response.ok || payload?.verification_status !== "SUCCESS") return null;
  return event;
}
