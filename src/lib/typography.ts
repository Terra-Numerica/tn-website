const NBSP = " ";
const NARROW_NBSP = " ";

/**
 * French typographic spaces: keeps numbers, their units and the punctuation
 * that French sets apart from the word before on one line.
 *
 * Applied to every text of content/*.yml when it is loaded, so that editors
 * can type ordinary spaces. For text written in the pages (JSX), call it
 * explicitly.
 */
export function typo(text: string): string {
  return (
    text
      // Thousands: "172 000" (also "2 500 000").
      .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NARROW_NBSP}`)
      // A number and the word after it: "500 m²", "7 ans", "2 h".
      .replace(/(\d) (?=\p{L})/gu, `$1${NBSP}`)
      // Before ; ! ? (narrow) and : » (regular), after «.
      .replace(/ ([;!?])/g, `${NARROW_NBSP}$1`)
      .replace(/ ([:»])/g, `${NBSP}$1`)
      .replace(/(«) /g, `$1${NBSP}`)
  );
}
