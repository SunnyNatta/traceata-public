// Text helpers every writer uses, so a hostile name is escaped the same way in every format.
import { escapeText } from '../gpx/xml';

// eslint-disable-next-line no-control-regex -- the characters XML 1.0 cannot carry at all
const XML_FORBIDDEN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g;

/** Element text: characters XML cannot carry are dropped, the rest escaped. */
export const xmlText = (text: string): string => escapeText(text.replace(XML_FORBIDDEN, ''));

/** A coordinate as a file format wants it: at most 7 decimals, no trailing zeros. */
export const coord7 = (n: number): string => Number(n.toFixed(7)).toString();

/** An elevation in metres: at most 2 decimals, no trailing zeros. */
export const ele2 = (n: number): string => Number(n.toFixed(2)).toString();

/** A time as ISO 8601 UTC. */
export const isoTime = (ms: number): string => new Date(ms).toISOString();
