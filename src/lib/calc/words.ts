// Small helpers the calculators use to put their words together in any language. Pure, so each is tested.
import { regionalTag } from '../../i18n/locales';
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
  return regionalTag(pageTag, browser);
}
