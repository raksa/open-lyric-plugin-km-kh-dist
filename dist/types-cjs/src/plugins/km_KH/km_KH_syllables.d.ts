/**
 * One syllable of a Khmer word after another: where a tap puts a chord in the
 * Markdown preview, and what carries the chords of one verse to the next (the
 * preview plugins' `syllablePattern`).
 *
 * It goes by the spelling and looks nothing up, so now and then a word has one
 * too many or too few (`បារមី` is sung as three, and has two here).
 *
 * - A letter with a vowel begins a syllable, and one without closes the
 *   syllable before it: `សាស·នា`. At the end of a word such letters are sung
 *   in pairs, and only one that is left over closes: `ន·គរ`, `ឡើង·មក`.
 * - Some begin a syllable all the same: a letter that words do not end in, one
 *   before a joined `ន` or `ម` (which closes it), and one with a letter joined
 *   to it before another without a vowel.
 * - A letter with `៍` is silent, but `ក៍` and `ដ៍` are words of one letter.
 */
declare const KHMER_SYLLABLE_RE: RegExp;
export { KHMER_SYLLABLE_RE };
