/** Une clases condicionales sin dependencias externas. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Formatea un índice editorial: 1 → "01". */
export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}
