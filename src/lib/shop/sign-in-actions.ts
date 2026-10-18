"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { safeCallback } from "@/lib/shop/origin";

export async function signInWithGoogle(formData: FormData) {
  const callback = safeCallback(String(formData.get("callbackUrl") || ""));
  try {
    await signIn("google", { redirectTo: callback });
  } catch (error) {
    if (error instanceof AuthError) redirect("/sign-in?error=google");
    throw error;
  }
}

export async function signInWithEmail(formData: FormData) {
  const callback = safeCallback(String(formData.get("callbackUrl") || ""));
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect(`/sign-in?error=mail&callbackUrl=${encodeURIComponent(callback)}`);
  try {
    await signIn("resend", { email, redirectTo: callback });
  } catch (error) {
    if (error instanceof AuthError) redirect("/sign-in?error=mail");
    throw error;
  }
}

export async function signOutReader() {
  await signOut({ redirectTo: "/" });
}
