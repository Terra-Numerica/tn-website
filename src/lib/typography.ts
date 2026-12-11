const NBSP = " ";
const NARROW_NBSP = " ";

// Short words that must not end a line: they stay with the word that follows.
const SHORT_WORDS = "le|la|les|un|une|des|du|de|au|aux|à|en|et|ou|ce|ces|sa|ses|son|sur|par";
const SHORT_WORD = new RegExp(`(^|[\\s(«])(${SHORT_WORDS}) (?=[\\p{L}\\d])`, "giu");

/**
 * French typographic spaces: keeps numbers, their units, short words (articles,
 * prepositions) and the punctuation that French sets apart from the word
 * before on one line.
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
      // Short words stay with the next one: "du collectif", "les membres".
      .replace(SHORT_WORD, `$1$2${NBSP}`)
      // Before ; ! ? (narrow) and : » (regular), after «.
      .replace(/ ([;!?])/g, `${NARROW_NBSP}$1`)
      .replace(/ ([:»])/g, `${NBSP}$1`)
      .replace(/(«) /g, `$1${NBSP}`)
  );
}
