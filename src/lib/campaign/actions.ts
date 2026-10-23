"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { addUnconfirmedSubscriber, netherfiendGroupId, netherfiendListOpen } from "@/lib/nazarick/mailerlite";
import { rateLimit } from "@/lib/nazarick/rate";
import { ajGhostNewsletterChosen } from "@/lib/campaign/opt-in";
import { databaseConfigured } from "@/lib/db-ready";
import { nazarickDb } from "@/lib/nazarick/db";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

async function clientIp(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function joinHalloween(formData: FormData) {
  const ip = await clientIp();
  if (!rateLimit(`halloween:${ip}`, 5, 10 * 60 * 1000)) redirect("/netherfiend/halloween?result=slow#opt-in");
  if (clean(formData.get("company"), 80)) redirect("/netherfiend/halloween?result=held#opt-in");
  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200).toLowerCase();
  const consent = formData.get("consent") === "on";
  const tierRaw = clean(formData.get("tier"), 20);
  const tierInterest = tierRaw === "initiate" || tierRaw === "ascendant" || tierRaw === "sovereign" ? tierRaw : "";
  if (!name || !EMAIL.test(email) || !consent) redirect("/netherfiend/halloween?result=error#opt-in");

  let mailed = false;
  const mail = await addUnconfirmedSubscriber({
    email,
    name,
    groupId: process.env.MAILERLITE_HALLOWEEN_GROUP_ID,
    fields: tierInterest ? { tier_interest: tierInterest, src: "halloween-2026" } : { src: "halloween-2026" },
  });
  mailed = mail.ok;

  let stored = false;
  if (databaseConfigured()) {
    try {
      await nazarickDb().halloweenOptIn.upsert({
        where: { email },
        create: { email, name, tierInterest: tierInterest || null, status: mailed ? "unconfirmed" : "held" },
        update: { name, tierInterest: tierInterest || null, status: mailed ? "unconfirmed" : "held" },
      });
      stored = true;
    } catch (error) {
      console.warn("[halloween]", error instanceof Error ? error.message : "ledger");
    }
  }

  if (mailed) redirect("/netherfiend/halloween?result=unconfirmed#opt-in");
  if (stored) redirect("/netherfiend/halloween?result=held#opt-in");
  redirect("/netherfiend/halloween?result=unstored#opt-in");
}

export async function subscribeNetherfiend(formData: FormData) {
  const back = formData.get("return") === "book" ? "/netherfiend" : "/netherfiend/subscribe";
  const ip = await clientIp();
  if (!rateLimit(`nf-list:${ip}`, 5, 10 * 60 * 1000)) redirect(`${back}?result=slow#letters`);
  if (clean(formData.get("company"), 80)) redirect(`${back}?result=unconfirmed#letters`);
  const firstName = clean(formData.get("firstName"), 80);
  const email = clean(formData.get("email"), 200).toLowerCase();
  if (!EMAIL.test(email) || formData.get("consent") !== "on") redirect(`${back}?result=error#letters`);
  if (!netherfiendListOpen()) redirect(`${back}?result=soon#letters`);
  const mail = await addUnconfirmedSubscriber({
    email,
    name: firstName,
    groupId: netherfiendGroupId(),
    fields: { src: "netherfiend" },
  });
  if (mail.ok) redirect(`${back}?result=unconfirmed#letters`);
  redirect(`${back}?result=failed#letters`);
}

export async function claimNetherfiend(formData: FormData) {
  const ip = await clientIp();
  if (!rateLimit(`claim-nf:${ip}`, 5, 10 * 60 * 1000)) redirect("/netherfiend/claim?result=slow#opt-in");
  if (clean(formData.get("company"), 80)) redirect("/netherfiend/claim?result=held#opt-in");
  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200).toLowerCase();
  if (!name || !EMAIL.test(email) || formData.get("consent") !== "on") redirect("/netherfiend/claim?result=error#opt-in");
  const mail = await addUnconfirmedSubscriber({
    email,
    name,
    groupId: process.env.MAILERLITE_READER_GROUP_ID,
    fields: { book: "netherfiend", src: "newsletter" },
  });
  let stored = false;
  if (databaseConfigured()) {
    try {
      await nazarickDb().readerClaim.upsert({
        where: { email_bookSlug: { email, bookSlug: "netherfiend" } },
        create: { email, name, bookSlug: "netherfiend", newsletterOptIn: false, bookStatus: mail.ok ? "unconfirmed" : "held" },
        update: { name, bookStatus: mail.ok ? "unconfirmed" : "held" },
      });
      stored = true;
    } catch (error) {
      console.warn("[claim]", error instanceof Error ? error.message : "ledger");
    }
  }
  if (mail.ok) redirect("/netherfiend/claim?result=unconfirmed#opt-in");
  if (stored) redirect("/netherfiend/claim?result=held#opt-in");
  redirect("/netherfiend/claim?result=unstored#opt-in");
}

export async function claimAjGhost(formData: FormData) {
  const ip = await clientIp();
  if (!rateLimit(`claim-aj:${ip}`, 5, 10 * 60 * 1000)) redirect("/netherfiend/claim/aj-ghost?result=slow#opt-in");
  if (clean(formData.get("company"), 80)) redirect("/netherfiend/claim/aj-ghost?result=held#opt-in");
  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200).toLowerCase();
  const newsletter = ajGhostNewsletterChosen(formData.get("ajGhostNewsletter"));
  if (!name || !EMAIL.test(email) || formData.get("consent") !== "on") redirect("/netherfiend/claim/aj-ghost?result=error#opt-in");

  const bookMail = await addUnconfirmedSubscriber({
    email,
    name,
    groupId: process.env.MAILERLITE_AJ_GHOST_BOOK_GROUP_ID,
    fields: { book: "aj-ghost", list: "book" },
  });
  let newsMail = false;
  if (newsletter) {
    const news = await addUnconfirmedSubscriber({
      email,
      name,
      groupId: process.env.MAILERLITE_AJ_GHOST_NEWSLETTER_GROUP_ID,
      fields: { book: "aj-ghost", list: "newsletter" },
    });
    newsMail = news.ok;
  }

  let stored = false;
  if (databaseConfigured()) {
    try {
      await nazarickDb().readerClaim.upsert({
        where: { email_bookSlug: { email, bookSlug: "aj-ghost" } },
        create: {
          email,
          name,
          bookSlug: "aj-ghost",
          newsletterOptIn: newsletter,
          bookStatus: bookMail.ok ? "unconfirmed" : "held",
          newsletterStatus: newsletter ? (newsMail ? "unconfirmed" : "held") : null,
        },
        update: {
          name,
          newsletterOptIn: newsletter,
          bookStatus: bookMail.ok ? "unconfirmed" : "held",
          newsletterStatus: newsletter ? (newsMail ? "unconfirmed" : "held") : null,
        },
      });
      stored = true;
    } catch (error) {
      console.warn("[aj-ghost]", error instanceof Error ? error.message : "ledger");
    }
  }

  if (!stored && !bookMail.ok) redirect("/netherfiend/claim/aj-ghost?result=unstored#opt-in");
  if (bookMail.ok && (!newsletter || newsMail)) redirect("/netherfiend/claim/aj-ghost?result=unconfirmed#opt-in");
  if (bookMail.ok && newsletter && !newsMail) redirect("/netherfiend/claim/aj-ghost?result=book-only#opt-in");
  redirect("/netherfiend/claim/aj-ghost?result=held#opt-in");
}
