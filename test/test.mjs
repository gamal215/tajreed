import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../src/index.js';
import fs from 'fs';
test('tashkeel/tatweel', () => {
  assert.equal(T.stripTashkeel('مُحَمَّدٌ'), 'محمد');
  assert.equal(T.stripTatweel('العـــربية'), 'العربية');
});
test('unify', () => {
  assert.equal(T.unifyHamza('أإآٱ'), 'اااا');
  assert.equal(T.unifyTaMarbuta('مدرسة'), 'مدرسه');
  assert.equal(T.unifyYa('مصطفى'), 'مصطفي');
});
test('digits', () => {
  assert.equal(T.toWesternDigits('٠١٢٣٤٥٦٧٨٩ ۰۱۲'), '0123456789 012');
  assert.equal(T.toArabicDigits('سنة 2026'), 'سنة ٢٠٢٦');
});
test('normalize', () => {
  assert.equal(T.normalize('أَلْقُرْآنُ الكَرِيمُ ١٢'), 'القران الكريم 12');
});
test('includes/search', () => {
  assert.ok(T.includes('قِفَا نَبْكِ مِنْ ذِكْرَى حَبِيبٍ', 'ذكري'));
  assert.ok(T.includes('إسلام', 'اسلام'));
  assert.ok(!T.includes('كتاب', 'قلم'));
  assert.deepEqual(T.search(['أحمد', 'إبراهيم', 'سعيد'], 'احمد'), ['أحمد']);
  assert.deepEqual(T.search([{n:'مَدْرَسَة'},{n:'بيت'}], 'مدرسه', x=>x.n).length, 1);
});
test('highlight', () => {
  assert.equal(T.highlight('قِفَا نَبْكِ', 'نبك'), 'قِفَا <mark>نَبْكِ</mark>');
  assert.equal(T.highlight('إسلام وسلام', 'اسلام'), '<mark>إسلام</mark> وسلام');
  assert.equal(T.highlight('a<b', 'x'), 'a&lt;b');
  assert.equal(T.highlight('كتاب', ''), 'كتاب');
});
test('browser bundle exposes global', async () => {
  const code = fs.readFileSync(new URL('../dist/tajreed.min.js', import.meta.url), 'utf8');
  const g = new Function(code + ';return Tajreed;')();
  assert.equal(g.normalize('أُمّ'), 'ام');
});
