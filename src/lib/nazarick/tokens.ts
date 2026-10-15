/**
 * Token economy stub. Prices are published in the catalog. This module does not
 * write Firestore, does not read users.wallet / popCoins, and does not take payment.
 * It stays dark unless NAZARICK_TOKENS_ENABLED=true.
 */

import { tokensEnabled } from "./flags";
import { CREDIT_FACE_VALUE_USD, CREDIT_PACKS } from "./catalog";
import { LEGAL_PLACEHOLDERS } from "./site";

export function tokenStubStatus() {
  return {
    enabled: tokensEnabled(),
    mode: "stub" as const,
    currency: "NZT",
    faceValueUsd: CREDIT_FACE_VALUE_USD,
    packs: CREDIT_PACKS,
    collections: ["nz_wallets", "nz_ledger", "nz_price_book", "nz_orders", "nz_packs"],
    writes: "none",
    payment: "not_connected",
    minted: false,
    usesClientWallet: false,
    legal: LEGAL_PLACEHOLDERS.credits,
    note: "No credits are minted. A payment provider is not connected. The client-writable users.wallet is not used.",
  };
}
