export function paypalOpen(): boolean {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

export function cashfreeOpen(): boolean {
  return Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
}

export function checkoutOpen(): boolean {
  return paypalOpen() || cashfreeOpen();
}

export function authOpen(): boolean {
  return Boolean(process.env.AUTH_SECRET);
}
