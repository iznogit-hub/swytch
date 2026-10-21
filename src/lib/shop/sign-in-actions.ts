"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { safeCallback } from "@/lib/shop/origin";

export async function signInWithEmail(formData: FormData) {
  const callback = safeCallback(String(formData.get("callbackUrl") || ""));
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect(`/sign-in?error=mail&callbackUrl=${encodeURIComponent(callback)}`);
  try {
    await signIn("resend", { email, redirectTo: callback });
  } catch (error) {
    if (typeof error === "object" && error && "digest" in error && String((error as { digest?: string }).digest).startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    if (error instanceof AuthError) redirect("/sign-in?error=mail");
    redirect("/sign-in?error=mail");
  }
}

export async function signOutReader() {
  await signOut({ redirectTo: "/" });
}
