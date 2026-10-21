"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { isLocale } from "@/lib/i18n/messages";

export async function setLocale(formData: FormData) {
  const raw = String(formData.get("locale") || "en");
  const locale = isLocale(raw) ? raw : "en";
  const jar = await cookies();
  jar.set("ls_locale", locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/", "layout");
}
