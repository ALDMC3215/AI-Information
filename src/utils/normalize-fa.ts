/**
 * Normalizes Persian and Arabic strings for consistent search matching
 * without changing how original text is rendered to the reader.
 */
export function normalizeFaEn(input: string): string {
  return (input || '')
    .normalize('NFKC')
    // Arabic yeh / alef maksura -> Persian yeh
    .replace(/[\u064A\u0649\u06D2]/g, '\u06CC')
    // Arabic kaf -> Persian kaf
    .replace(/\u0643/g, '\u06A9')
    // Arabic tah marbuta -> heh
    .replace(/\u0629/g, '\u0647')
    // Alef variants -> bare alef
    .replace(/[\u0622\u0623\u0625]/g, '\u0627')
    // Remove Arabic diacritics and tatweel
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    // Join zero-width non-joiner seamlessly so کتاب‌خانه matches کتابخانه
    .replace(/\u200c/g, '')
    // Persian/Arabic digits -> ASCII digits for search matching
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesSearch(haystack: string, query: string): boolean {
  const cleanQuery = normalizeFaEn(query);
  if (!cleanQuery) return true;
  const cleanTarget = normalizeFaEn(haystack);
  const compactTarget = cleanTarget.replace(/\s+/g, '');
  return cleanQuery
    .split(' ')
    .every((token) => cleanTarget.includes(token) || compactTarget.includes(token));
}
