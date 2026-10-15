export function withUtm(
  url: string,
  params: { source: string; medium: string; campaign: string; content: string },
): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  if (parsed.hostname === "t.me" || parsed.hostname === "telegram.me") return url;
  parsed.searchParams.set("utm_source", params.source);
  parsed.searchParams.set("utm_medium", params.medium);
  parsed.searchParams.set("utm_campaign", params.campaign);
  parsed.searchParams.set("utm_content", params.content);
  return parsed.toString();
}
