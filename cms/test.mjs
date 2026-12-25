// node cms/test.mjs: the kit's checks (cms/kit/test-site.mjs), and Phukumhom's own. 1/3, 2/3, 3/3: a third of them.
import assert from 'node:assert/strict';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WORDS } from './kit/content.mjs';
import { publish, runExtract } from './kit/publish.mjs';
import { checkWords } from './kit/words.mjs';
import { check, copyOf, pub, testSite } from './kit/test-site.mjs';
import { site } from './site.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
testSite(ROOT, site);
const r = site.read(ROOT), open = r.fields.filter((f) => f.editable !== false), by = new Map(r.fields.map((f) => [f.key, f]));
// somebody may have typed anything in SPINE: what a text may state is checked on the words this repository wrote
const typed = new Set(Object.keys(JSON.parse(readFileSync(path.join(ROOT, WORDS), 'utf8')).texts)), ours = open.filter((f) => !typed.has(f.key));
const using = (say, fn) => check(say, () => { const dir = copyOf(ROOT); try { fn(dir, (f) => readFileSync(path.join(dir, f), 'utf8')); } finally { rmSync(dir, { recursive: true, force: true }); } });
const go = (dir, changes) => { const x = publish(dir, site, pub(changes)); assert.equal(x.status, 'built', JSON.stringify(x)); assert.deepEqual(x.refused, []); return x; };

check('no open text states a price, a time of day, a measure, a phone number or an address, in either language', () => {
  const FACT = /[0-9๐-๙฿@]|\b(baht|THB|a\.?m\.?|p\.?m\.?|noon|midnight|kilomet\w+|km|square met\w+|minutes?|free of charge|refund\w*|deposit)\b|บาท|นาฬิกา|กิโลเมตร|ตารางเมตร|นาที|มัดจำ|คืนเงิน|หมู่ที่/i;
  const fine = new Set(['answers.stargazing.link.label', 'ui.planner.nightOne', 'seo.stay.title', 'seo.stay.h1', 'location.address.intro']);   // the next 30 nights, 1 night, three kinds of room
  for (const f of ours) for (const l of f.langs) if (!fine.has(f.key)) assert.doesNotMatch(r.content[f.key][l], FACT, `${f.key} (${l})`);
});
check('what the resort confirmed for one exact wording is locked', () => {
  for (const k of ['rooms.deluxe-bathtub.gloss', 'rooms.executive-pool-spa.bathing', 'rooms.deluxe-balcony.goodToKnow.1', 'answers.pets.answer.0', 'answers.cancellation-payment.answer.0', 'answers.check-in-out.answer.0', 'food.breakfast.value', 'doing.stargazing.description', 'home.closing.bookingNote', 'home.closing.review.figure', 'ui.patterns.copyright', 'site.address.value', 'contact.form.privacyLink']) assert.equal(by.get(k)?.editable, false, k);
  for (const f of r.fields) if (/^(privacy|terms)\.|dark.sky|bookingNote|review\.|^ui\.names\./i.test(f.key)) assert.equal(f.editable, false, f.key);
  for (const f of ours) for (const l of f.langs) assert.doesNotMatch(r.content[f.key][l], /dark sky (park|protection)|protection area|เขตอนุรักษ์|เขตสงวน/i, `${f.key} (${l})`);
});
check('a fact about the rooms, how booking works, and what happens to what a visitor types is locked wherever it stands', () => {
  for (const k of ['home.setting.statementMore', 'home.stay.intro', 'home.rooftop.tub', 'stay.body.0', 'stay.glance.times', 'stay.practical.notes.0', 'home.setting.tiles.reference', 'contact.body.draft', 'contact.glance.draft', 'contact.enquiry.intro.draft', 'contact.form.draftNote', 'rooms.deluxe-balcony.goodToKnow.0']) assert.equal(by.get(k)?.editable, false, k);
  for (const f of r.fields) if (/^rooms\..*\.(summary|distinction)/.test(f.key)) assert.equal(f.editable, false, f.key);
  for (const k of ['ui.actions.copyEnquiry', 'contact.form.steps.one', 'contact.form.steps.two', 'contact.form.copiedHeading', 'contact.form.copiedBody', 'contact.form.messageHint', 'answers.access-needs.answer.1', 'ui.patterns.upToAdults', 'room.facts.guestsLabel', 'room.facts.guestsNote', 'stay.statement', 'home.setting.tiles.roomTypes.note', 'home.rooftop.sharedPool']) assert.equal(by.get(k)?.editable, false, k);
  // one sentence, one answer: a sentence locked in one place is not open in another, but for these four, which state no fact
  const parts = (s) => s.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => x.length > 25), fine = /^(On clear evenings, the rooftop|It is the room’s own piece|If steps, distances or getting|If you need help finding)/;
  const locked = new Set(r.fields.filter((f) => f.editable === false).flatMap((f) => parts(r.content[f.key].en)));
  for (const f of ours) if (f.kind !== 'seo') for (const s of parts(r.content[f.key].en)) assert.ok(!locked.has(s) || fine.test(s), `${f.key}: “${s}” is locked elsewhere`);
});
check('a list is listed whole: a line added by hand is named in cms/site.mjs, and the locks after it still fit', () => {
  const list = (k) => k.replace(/\.\d+(?=\.|$)/g, '.#'), lists = new Set(r.fields.map((f) => f.key).filter((k) => list(k) !== k).map(list)), missing = [];
  const walk = (x, key, lang) => {
    if (typeof x === 'string') { if (lang && lists.has(list(key)) && list(key) !== key && !by.has(key)) missing.push(key); return; }
    if (!x || typeof x !== 'object') return;
    for (const [k, v] of Object.entries(x)) { const l = !lang && 'en' in x && /^(en|th|zh)$/.test(k); walk(v, l ? key : `${key}.${Array.isArray(x) && typeof v?.id === 'string' ? v.id : k.replace(/[^\w-]/g, '-')}`, lang || l); }
  };
  for (const s of Object.values(r.source)) for (const [n, tree] of Object.entries(JSON.parse(s))) walk(tree, n, false);
  const fine = /^(privacy|terms)\.|^rooms\.executive-pool-spa\.goodToKnow\.0$/;   // blocks with a condition; the note about the spa tub stands in a box of its own
  assert.deepEqual(missing.filter((k) => !fine.test(k)), []);
});
check('the address SPINE\u2019s answer waits for is the one the website is built for', () => {
  assert.ok(readFileSync(path.join(ROOT, '.github/workflows/pages.yml'), 'utf8').includes(`--origin "${site.url.slice(0, -1)}"`));
});
check('inside SPINE\u2019s frame nobody is asked about cookies and nothing is counted', () => {
  assert.match(readFileSync(path.join(ROOT, 'src/components/analytics/consent.ts'), 'utf8'), /getConsentSnapshot\(\): ConsentState \{\s*if \(insideAFrame\(\)\) return "unknown";/);
});
check('words this resort never uses are refused, and nothing on the website uses one', () => {
  const f = open.find((x) => x.langs.length === 2 && !x.tokens && x.maxLen >= 80);
  for (const w of ['A luxury stay', 'Nestled in the hills', 'A hidden gem', 'Your private villa', 'A jacuzzi for two']) assert.match(checkWords(f, 'en', w, site) ?? '', /never uses/, w);
  for (const w of ['ห้องพักหรูหรา', 'อ่างสปา']) assert.match(checkWords(f, 'th', w, site) ?? '', /never uses/, w);
  assert.match(checkWords(f, 'th', 'ภูคาหอม รีสอร์ท', site) ?? '', /ภูคำหอม/);
  for (const [k, c] of Object.entries(r.content)) for (const [l, w] of Object.entries(c)) assert.equal(checkWords({ maxLen: 0, tokens: w.match(/\{[^{}]*\}/g) ?? [] }, l, w, site), null, `${k} (${l})`);
});
check('a word in italics is in its sentence', () => {
  const said = r.fields.filter((f) => /is in italics in English/.test(f.label));
  assert.ok(typed.size || said.length > 10);
  for (const f of said) assert.ok(r.content[f.key].en.includes(/\(“(.+?)” is in italics/.exec(f.label)[1]), f.key);
});
using('a line put in front of a list by hand: SPINE\u2019s words stay with their sentence, and nothing else moves', (dir, file) => {
  const src = 'src/content/pages/dining.ts', was = file(src), [a, b] = ['dining.body.0', 'dining.body.1'], at = [r.content[a], r.content[b]];
  if (typed.has(a) || typed.has(b) || was.split(JSON.stringify(at[0].en)).length !== 2 || was.split(JSON.stringify(at[0].th)).length !== 2) return;
  const x = { en: 'Words from SPINE.', th: 'คำจาก SPINE' }, y = { en: 'More of them.', th: 'อีกคำหนึ่ง' };
  go(dir, [{ key: a, ...x }, { key: b, ...y }]);
  writeFileSync(path.join(dir, src), was.replace(JSON.stringify(at[0].en), `"First of all.", ${JSON.stringify(at[0].en)}`).replace(JSON.stringify(at[0].th), `"ก่อนอื่น", ${JSON.stringify(at[0].th)}`));
  const moved = site.tidy(dir), now = site.read(dir);
  assert.deepEqual([moved.moved.length, moved.gone.length], [4, 0]);
  assert.deepEqual(now.content[a], { en: 'First of all.', th: 'ก่อนอื่น' });
  assert.deepEqual(now.content[b], x);
  assert.deepEqual(Object.keys(JSON.parse(file(WORDS)).texts).filter((k) => /^dining\.body\./.test(k)), [b, 'dining.body.2']);
  assert.deepEqual(JSON.parse(file(WORDS)).texts['dining.body.2'].en, { was: at[1].en, now: y.en });
  // out again: back where they were. A sentence that is really gone takes its words with it, and that is said
  writeFileSync(path.join(dir, src), was);
  site.tidy(dir);
  assert.deepEqual([site.read(dir).content[a], site.read(dir).content[b]], [x, y]);
  writeFileSync(path.join(dir, src), was.replace(JSON.stringify(at[0].en), '"Another sentence."'));
  assert.deepEqual(site.tidy(dir).gone, [`${a} (en): “${x.en}”`]);
  assert.deepEqual(site.read(dir).content[a], { en: 'Another sentence.', th: x.th });
});
using('the content files are never rewritten, and win once somebody changes them', (dir, file) => {
  const src = 'src/content/seo.ts', was = file(src), key = ours.find((f) => /^links\.room-/.test(f.key) && was.includes(JSON.stringify(r.content[f.key].en)))?.key, at = r.content[key];   // a key with a mark in the file ("room:deluxe-balcony")
  if (!key) return;   // every one of them was changed in SPINE
  go(dir, [{ key, en: 'a page of our own', th: 'หน้าของเรา' }]);
  assert.equal(file(src), was);
  assert.deepEqual(JSON.parse(file(WORDS)).texts[key].en, { was: at.en, now: 'a page of our own' });
  writeFileSync(path.join(dir, src), was.replaceAll(JSON.stringify(at.en), '"written by hand later"'));
  assert.deepEqual(site.read(dir).content[key], { en: 'written by hand later', th: 'หน้าของเรา' });
  // reading again forgets the English words that no longer count, and only those: they never come back
  runExtract(dir, site, ['--write']);
  assert.deepEqual(JSON.parse(file(WORDS)).texts[key], { th: { was: at.th, now: 'หน้าของเรา' } });
  writeFileSync(path.join(dir, src), was);
  assert.deepEqual(site.read(dir).content[key], { en: at.en, th: 'หน้าของเรา' });
  go(dir, [{ key, en: 'and changed again', th: 'หน้าของเรา' }]);
  assert.deepEqual(JSON.parse(file(WORDS)).texts[key].en, { was: at.en, now: 'and changed again' });
});
