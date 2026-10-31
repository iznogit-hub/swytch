const LISTENING_PREFIXES = ["/library", "/search", "/festivals", "/directory", "/linker", "/book-bank"];

export function isListeningPath(path: string): boolean {
  return LISTENING_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
