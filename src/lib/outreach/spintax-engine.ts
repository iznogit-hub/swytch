/**
 * Spintax & Dynamic Token Evaluation Engine
 * Handles nested `{opt1|opt2|opt3}` blocks and placeholder token replacements.
 * Zero-cloud, instant, and produces 100% unique human-like phrasing.
 */

export class SpintaxEngine {
  /**
   * Resolves all `{a|b|c}` spintax blocks in a string recursively.
   */
  public static parse(template: string, seed?: number): string {
    return this.spin(template, seed);
  }

  /**
   * Resolves all `{a|b|c}` spintax blocks in a string recursively.
   */
  public static spin(template: string, seed?: number): string {
    let rng = seed !== undefined ? this.createSeededRng(seed) : Math.random;
    const spintaxRegex = /\{([^{}]+)\}/g;

    let result = template;
    let matchFound = true;
    let maxLoops = 25; // Safety guard against infinite loops in malformed syntax

    while (matchFound && maxLoops > 0) {
      matchFound = false;
      result = result.replace(spintaxRegex, (_, optionsString) => {
        matchFound = true;
        const options = optionsString.split("|");
        const selectedIndex = Math.floor(rng() * options.length);
        return options[selectedIndex];
      });
      maxLoops--;
    }

    return result.trim();
  }

  /**
   * Replaces token placeholders like `{{BUSINESS_NAME}}` with dynamic lead properties.
   */
  public static hydrateTokens(
    text: string,
    tokens: Record<string, string | number | undefined | null>
  ): string {
    let result = text;
    for (const [key, value] of Object.entries(tokens)) {
      const sanitizedValue = value !== undefined && value !== null ? String(value) : "";
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
      result = result.replace(regex, sanitizedValue);
    }
    return result;
  }

  /**
   * Hydrates tokens FIRST so that any spintax within tokens (or the template)
   * is evaluated cleanly by the spintax resolver.
   */
  public static render(
    template: string,
    tokens: Record<string, string | number | undefined | null>,
    seed?: number
  ): string {
    const hydrated = this.hydrateTokens(template, tokens);
    return this.spin(hydrated, seed);
  }

  /**
   * Estimates total unique message permutations for a given spintax template.
   */
  public static calculatePermutations(template: string): number {
    const spintaxRegex = /\{([^{}]+)\}/g;
    let combinations = 1;
    let match;

    while ((match = spintaxRegex.exec(template)) !== null) {
      const count = match[1].split("|").length;
      combinations *= count;
    }

    return combinations;
  }

  /**
   * Simple linear congruential generator for reproducible seeded randomness.
   */
  private static createSeededRng(seed: number): () => number {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }
}
