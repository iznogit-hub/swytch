/** The AJ Ghost newsletter box counts only when it is explicitly checked. */
export function ajGhostNewsletterChosen(value: FormDataEntryValue | null): boolean {
  return value === "on";
}
