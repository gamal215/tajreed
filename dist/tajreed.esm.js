/*! tajreed | Copyright 2026 جمال أيمن (Gamal Ayman) | SPDX-License-Identifier: Apache-2.0 */
const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
const MARKS_G = new RegExp(MARKS.source, 'g');
const TASHKEEL_G = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩';
const PERSIAN = '۰۱۲۳۴۵۶۷۸۹';

export const stripTashkeel = (s) => String(s).replace(TASHKEEL_G, '');
export const stripTatweel = (s) => String(s).replace(/\u0640/g, '');
export const unifyHamza = (s) => String(s).replace(/[أإآٱ]/g, 'ا');
export const unifyTaMarbuta = (s) => String(s).replace(/ة/g, 'ه');
export const unifyYa = (s) => String(s).replace(/ى/g, 'ي');
export const toWesternDigits = (s) =>
  String(s).replace(/[٠-٩۰-۹]/g, (c) => {
    const i = ARABIC_INDIC.indexOf(c);
    return i < 0 ? PERSIAN.indexOf(c) : i;
  });
export const toArabicDigits = (s) => String(s).replace(/[0-9]/g, (c) => ARABIC_INDIC[c]);

const fold = (c) =>
  c === 'أ' || c === 'إ' || c === 'آ' || c === 'ٱ' ? 'ا' : c === 'ة' ? 'ه' : c === 'ى' ? 'ي' : c;

// Normalize text. Returns the normalized string.
export const normalize = (s) =>
  toWesternDigits(String(s).replace(MARKS_G, '').replace(/[أإآٱةى]/g, fold));

// Normalize and keep a map from each normalized index to its original index.
const mapped = (s) => {
  s = String(s);
  let t = '';
  const map = [];
  for (let i = 0; i < s.length; i++) {
    if (MARKS.test(s[i])) continue;
    t += toWesternDigits(fold(s[i]));
    map.push(i);
  }
  return { t, map };
};

// True if text contains query, ignoring all Arabic spelling differences.
export const includes = (text, query) => {
  const q = normalize(query);
  return q === '' || normalize(text).includes(q);
};

// Filter a list of strings (or objects, with a key function) by query.
export const search = (items, query, key = (x) => x) =>
  items.filter((x) => includes(key(x), query));

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Wrap every match in <mark>, keeping the original text and diacritics.
// Output is HTML-escaped. Pass wrap(matchedText) to customize.
export const highlight = (text, query, wrap = (m) => '<mark>' + m + '</mark>') => {
  text = String(text);
  const q = normalize(query);
  if (!q) return esc(text);
  const { t, map } = mapped(text);
  let out = '', last = 0, from = 0, at;
  while ((at = t.indexOf(q, from)) > -1) {
    const a = map[at];
    let b = map[at + q.length - 1] + 1;
    while (b < text.length && MARKS.test(text[b])) b++;
    out += esc(text.slice(last, a)) + wrap(esc(text.slice(a, b)));
    last = b;
    from = at + q.length;
  }
  return out + esc(text.slice(last));
};
