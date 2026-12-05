# Tajreed (تجريد)
[العربية](README.ar.md)

> Part of a set of small, dependency-free Arabic tools: **[أدوات عربية](https://gamal215.github.io/arabic-tools/)**.

> **In Node with npm?** [ghirbal](https://github.com/gamal215/ghirbal) is the npm/Node package, with a search index and exact match ranges. Tajreed is the browser bundle and the citable one (DOI).
>
> **في Node عبر npm؟** [غربال](https://github.com/gamal215/ghirbal) هو حزمة npm/Node، بفهرس بحث ومواضع مطابقة دقيقة. تجريد هو ملف المتصفّح والنسخة القابلة للاستشهاد (DOI).

Tiny, dependency-free Arabic text normalization and search. About 2 KB minified (about 1 KB gzipped). Works in the browser and in Node.

Search that ignores tashkeel, tatweel, hamza forms, ta marbuta, alef maqsura and Arabic-Indic digits, so "إسلام" finds "اسلام", "ذِكْرَى" finds "ذكري", and "٢٠٢٦" finds "2026".

## Install

There is no npm package; use the files in `dist/` straight from this repo. Download `dist/tajreed.min.js` and use a script tag:

```html
<script src="tajreed.min.js"></script>
<script>
  Tajreed.normalize('أَلْقُرْآنُ'); // "القران"
</script>
```

## Usage

```js
import { normalize, includes, search, highlight } from './tajreed.esm.js';

normalize('أَلْقُرْآنُ الكَرِيمُ ١٢');   // "القران الكريم 12"

includes('قِفَا نَبْكِ مِنْ ذِكْرَى', 'ذكري'); // true

search(['أحمد', 'إبراهيم', 'سعيد'], 'احمد');   // ['أحمد']
search(books, 'مدرسه', (b) => b.title);         // objects, with a key function

highlight('قِفَا نَبْكِ', 'نبك');
// 'قِفَا <mark>نَبْكِ</mark>'  (original text and diacritics kept, HTML escaped)

highlight('إسلام', 'اسلام', (m) => `<b>${m}</b>`); // custom wrapper
```

## API

| Function | What it does |
| --- | --- |
| `stripTashkeel(s)` | Remove diacritics and Quranic marks |
| `stripTatweel(s)` | Remove kashida (ـ) |
| `unifyHamza(s)` | أ إ آ ٱ to ا |
| `unifyTaMarbuta(s)` | ة to ه |
| `unifyYa(s)` | ى to ي |
| `toWesternDigits(s)` | ٠١٢ and ۰۱۲ to 012 |
| `toArabicDigits(s)` | 012 to ٠١٢ |
| `normalize(s)` | All of the above, except `toArabicDigits` |
| `includes(text, query)` | True if text contains query, ignoring all differences |
| `search(items, query, key?)` | Filter strings, or objects via `key` |
| `highlight(text, query, wrap?)` | Wrap matches in `<mark>`, keeping the original text. Output is HTML-escaped |

Notes: ؤ and ئ are left as they are, since merging them changes meaning in too many words. Matching is substring based, not word based.

## Demo

Open `demo/index.html` in a browser.

## Develop

```
npm install
npm test
```

## From a CDN, without npm

jsDelivr serves this repo directly, so you can use it without cloning:

```html
<script src="https://cdn.jsdelivr.net/gh/gamal215/tajreed@main/dist/tajreed.min.js"></script>
```

## License

Apache-2.0, copyright جمال أيمن (Gamal Ayman). See `LICENSE` and `NOTICE`. If you redistribute the code or a modified version, keep the `NOTICE` file and the copyright header in the files.
