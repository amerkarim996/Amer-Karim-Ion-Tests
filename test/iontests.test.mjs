import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const T = require("../lib.js");

test("the flame colours the course tests", () => {
  assert.equal(T.flameFor('Na+').colourAr, 'أصفر ذهبي');
  assert.equal(T.flameFor('K+').colourAr, 'بنفسجي باهت');
  assert.equal(T.flameFor('Cu2+').colourEn, 'blue green');
  assert.throws(() => T.flameFor('Zn2+'), /مش في جدول اختبار اللهب/);
});

test("the hydroxide precipitates, including the ones that dissolve in excess", () => {
  assert.match(T.hydroxideFor('Cu2+').resultAr, /أزرق/);
  assert.match(T.hydroxideFor('Fe3+').resultAr, /بني/);
  assert.match(T.hydroxideFor('Zn2+').resultAr, /يذوب في الزيادة/);
  assert.match(T.hydroxideFor('Ca2+').resultAr, /لا يذوب/);
  assert.match(T.hydroxideFor('NH4+').resultAr, /مافيش راسب/);
  assert.throws(() => T.hydroxideFor('Ag+'), /مش في جدول/);
});

test("the gas tests, looked up in either case", () => {
  assert.match(T.gasFor('co2').testAr, /ماء الجير/);
  assert.match(T.gasFor('O2').testAr, /شظية/);
  assert.match(T.gasFor('NH3').testAr, /عبّاد الشمس/);
  assert.throws(() => T.gasFor('Xe'), /مش في جدول الاختبارات/);
});

test("the seeded shuffle is repeatable, which is what makes the quiz testable", () => {
  const a = T.shuffle([1, 2, 3, 4, 5], 42);
  const b = T.shuffle([1, 2, 3, 4, 5], 42);
  assert.deepEqual(a, b, "the same seed gives the same order");
  assert.notDeepEqual(a, T.shuffle([1, 2, 3, 4, 5], 43), "a different seed gives a different order");
  assert.deepEqual(a.slice().sort(), [1, 2, 3, 4, 5], "and nothing is lost");
});

test("a quiz asks the questions it has and no more", () => {
  const flameQuiz = T.quiz('flame', 4, 7);
  assert.equal(flameQuiz.length, 4);
  assert.equal(flameQuiz[0].n, 1, "questions are numbered from one");
  assert.ok(flameQuiz.every(q => typeof q.prompt === 'string' && q.answer));
  const tooMany = T.quiz('gas', 99, 7);
  assert.equal(tooMany.length, T.GASES.length, "never more questions than the bank holds");
  assert.throws(() => T.quiz('colour', 3), /flame أو hydroxide أو gas/);
  assert.throws(() => T.quiz('flame', 0), /1 على الأقل/);
});

test("scoring counts the right answers, ignoring case and spaces", () => {
  const key = ['Na+', 'K+', 'Cu2+'];
  assert.deepEqual(T.score(['na+', 'K+', ' Cu2+ '], key), { right: 3, total: 3, percent: 100 });
  assert.deepEqual(T.score(['Na+', 'Ca2+', 'Cu2+'], key), { right: 2, total: 3, percent: 2 / 3 * 100 });
  assert.throws(() => T.score(['Na+'], key), /يساوي عدد الأسئلة/);
});

test("the lists handed out cannot change the tables", () => {
  const list = T.flameList();
  list[0].colourAr = 'tampered';
  assert.notEqual(T.flameFor('Na+').colourAr, 'tampered');
});