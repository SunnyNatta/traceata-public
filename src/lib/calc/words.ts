// Small helpers the calculators use to put their words together in any language. Pure, so each is tested.
import { intlTag } from '../../i18n/ui';

/** A set of plural forms for one phrase: English needs `one` and `other`; other languages add `few`, `many` and so on. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** The form of `forms` that `n` takes in `locale`, `other` when the language's form is missing. */
export function plural(forms: PluralForms, n: number, locale: string): string {
  return forms[new Intl.PluralRules(locale).select(n)] ?? forms.other;
}

/**
 * The tag for numbers, dates and times a calculator shows: the visitor's own browser language when it is the page's
 * language (so an `en-GB` visitor on the English page keeps a 24-hour clock), else the page's language.
 */
export function displayLocale(
  pageTag: string = intlTag(),
  browser: readonly string[] = typeof navigator === 'undefined' ? [] : navigator.languages,
): string {
  const language = (tag: string) => tag.toLowerCase().split('-')[0];
  const page = pageTag.toLowerCase();
  // A page in a regional variant (pt-BR, es-419) keeps its own region unless the browser names exactly that.
  const exact = browser.find((tag) => tag.toLowerCase() === page);
  if (exact) return exact;
  if (page.includes('-')) return pageTag;
  return browser.find((tag) => language(tag) === language(pageTag)) ?? pageTag;
}
