export function razorpayOpen(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export function checkoutOpen(): boolean {
  return razorpayOpen();
}

export function authOpen(): boolean {
  return Boolean(process.env.AUTH_SECRET);
}
