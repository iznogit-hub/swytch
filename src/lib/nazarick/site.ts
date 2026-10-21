import { BRAND_LINE, BRAND_NAME, HOUSE_NAME } from "@/config/storefront";

export const NAZARICK_ORIGIN = "https://www.loyalties.space";
export const PRODUCT_NAME = BRAND_NAME;
export const PARENT_NAME = HOUSE_NAME;
export { BRAND_LINE };

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${NAZARICK_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export const LEGAL_PLACEHOLDERS = {
  refunds:
    "[LEGAL PLACEHOLDER] Refunds, credit expiry, and whether purchased credits survive cancellation are not decided. Counsel has not signed off. This is not a refund policy.",
  jurisdiction:
    "[LEGAL PLACEHOLDER] The selling entity, billing jurisdiction, and prepaid-credit consumer rules for the target markets are not final.",
  credits:
    "[LEGAL PLACEHOLDER] Included monthly credits are proposed to expire at the end of the billing cycle. Top-up credits are proposed not to expire while a subscription stays active. This is not a final term.",
  payments:
    "Billing is not connected. Saving a plan does not charge a card and does not mint credits.",
} as const;
