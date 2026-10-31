/**
 * Feature flag utilities for new surfaces.
 * Both Book Bank and Worldwide Festival Map ship behind feature flags.
 * Directory enables author discovery and swap partner matching.
 * Linker enables AI matchmaking, syndicate stores, and collaboration pings.
 */

export function bookBankEnabled(): boolean {
  const flag = process.env.NEXT_PUBLIC_FEATURE_BOOK_BANK ?? process.env.FEATURE_BOOK_BANK;
  return flag === "1" || flag === "true";
}

export function festivalsEnabled(): boolean {
  const flag = process.env.NEXT_PUBLIC_FEATURE_FESTIVALS ?? process.env.FEATURE_FESTIVALS;
  return flag === "1" || flag === "true";
}

export function directoryEnabled(): boolean {
  const flag = process.env.NEXT_PUBLIC_FEATURE_DIRECTORY ?? process.env.FEATURE_DIRECTORY;
  return flag === "1" || flag === "true";
}

export function linkerEnabled(): boolean {
  const flag = process.env.NEXT_PUBLIC_FEATURE_LINKER ?? process.env.FEATURE_LINKER;
  return flag === "1" || flag === "true";
}
