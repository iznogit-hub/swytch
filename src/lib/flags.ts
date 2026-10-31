/**
 * Public shelves are on unless a flag is explicitly "0" or "false".
 */

function surfaceEnabled(flag: string | undefined): boolean {
  if (flag === "0" || flag === "false") return false;
  return true;
}

export function bookBankEnabled(): boolean {
  return surfaceEnabled(process.env.NEXT_PUBLIC_FEATURE_BOOK_BANK ?? process.env.FEATURE_BOOK_BANK);
}

export function festivalsEnabled(): boolean {
  return surfaceEnabled(process.env.NEXT_PUBLIC_FEATURE_FESTIVALS ?? process.env.FEATURE_FESTIVALS);
}

export function directoryEnabled(): boolean {
  return surfaceEnabled(process.env.NEXT_PUBLIC_FEATURE_DIRECTORY ?? process.env.FEATURE_DIRECTORY);
}

export function linkerEnabled(): boolean {
  return surfaceEnabled(process.env.NEXT_PUBLIC_FEATURE_LINKER ?? process.env.FEATURE_LINKER);
}
