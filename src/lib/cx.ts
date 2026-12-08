/** Joins class names, ignoring falsy values: cx(styles.card, active && styles.active, className). */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
