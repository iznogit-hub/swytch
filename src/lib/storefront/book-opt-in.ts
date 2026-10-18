export interface BookOptIn {
  name: string;
  email: string;
  src: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: string, max: number): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function parseBookOptIn(input: Record<string, string>): { ok: true; value: BookOptIn } | { ok: false } {
  const name = clean(input.name ?? "", 120);
  const email = clean(input.email ?? "", 200).toLowerCase();
  if (!name || !EMAIL.test(email)) return { ok: false };
  return {
    ok: true,
    value: {
      name,
      email,
      src: clean(input.src ?? "", 80),
      utm_source: clean(input.utm_source ?? "", 80),
      utm_medium: clean(input.utm_medium ?? "", 80),
      utm_campaign: clean(input.utm_campaign ?? "", 80),
    },
  };
}
