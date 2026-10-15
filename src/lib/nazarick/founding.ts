export function firstQuery(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

/** Cold email (utm_campaign=founding_authors) and Telegram (src=tg) land on the opt-in form. */
export function isFoundingAuthorLanding(params: Record<string, string | string[] | undefined>): boolean {
  const campaign = firstQuery(params.utm_campaign);
  const src = firstQuery(params.src);
  const offer = firstQuery(params.offer);
  return campaign === "founding_authors" || src === "tg" || offer === "blurb" || offer === "seo";
}
