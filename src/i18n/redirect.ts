/**
 * The head script that opens a page in the visitor's language before anything is drawn. A language
 * chosen in the picker (kept in `localStorage`) always wins. With no choice saved, an English page
 * moves to the browser's language when Traceata has it; a page under another prefix stays, so a shared
 * `/de/...` link opens in German. Search engines keep nothing in storage and read English, so they are
 * not moved. Kept in step with `matchBrowserLocale` and `localizedPath` by its tests.
 */
import { DEFAULT_LOCALE, LOCALES, LOCALE_STORAGE_KEY, localeSegment } from './locales';

const segments = LOCALES.map(localeSegment);
const tags = Object.fromEntries(LOCALES.map((l) => [l.toLowerCase(), localeSegment(l)]));
const plain = LOCALES.filter((l) => !l.includes('-') && l !== 'es').map(localeSegment);

export const LOCALE_REDIRECT_SCRIPT = `(function(){try{
var S=${JSON.stringify(segments)},D=${JSON.stringify(localeSegment(DEFAULT_LOCALE))},T=${JSON.stringify(tags)},P=${JSON.stringify(plain)};
function seg(p){var s=(p.split('/')[1]||'').toLowerCase();return s!==D&&S.indexOf(s)>=0?s:D;}
function match(list){for(var i=0;i<list.length;i++){var r=list[i];if(typeof r!=='string')continue;var t=r.replace(/_/g,'-').trim().toLowerCase();if(!t)continue;if(T[t])return T[t];var p=t.split('-'),l=p[0],g=p[1];
if(l==='pt')return 'pt-br';if(l==='es')return !g||g==='es'?'es':'es-419';if(P.indexOf(l)>=0)return l;}return null;}
var cur=seg(location.pathname),want=null,saved=null;
try{saved=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});}catch(e){}
if(typeof saved==='string'&&T[saved.toLowerCase()])want=T[saved.toLowerCase()];
else if(cur===D){var n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];want=match(n);}
if(!want||want===cur)return;
var rest=location.pathname;if(cur!==D)rest=rest.slice(cur.length+1)||'/';
location.replace((want===D?rest:'/'+want+rest)+location.search+location.hash);
}catch(e){}})();`;
