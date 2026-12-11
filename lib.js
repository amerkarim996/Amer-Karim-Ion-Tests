// Amer Karim Ion Tests - the flame tests, the hydroxide precipitates and the gas tests, with a quiz (no DOM)
(function (root) {
  'use strict';

  // Flame colours for the cations the course tests
  var FLAME = [
    { ion: 'Na+', colourAr: 'أصفر ذهبي', colourEn: 'golden yellow' },
    { ion: 'K+', colourAr: 'بنفسجي باهت', colourEn: 'lilac' },
    { ion: 'Ca2+', colourAr: 'أحمر طوبي', colourEn: 'brick red' },
    { ion: 'Cu2+', colourAr: 'أخضر مزرق', colourEn: 'blue green' },
    { ion: 'Li+', colourAr: 'أحمر قرمزي', colourEn: 'crimson' },
    { ion: 'Ba2+', colourAr: 'أخضر تفاحي', colourEn: 'apple green' }
  ];

  // What sodium hydroxide gives with each cation
  var HYDROXIDE = [
    { ion: 'Cu2+', resultAr: 'راسب أزرق لا يذوب في الزيادة', resultEn: 'blue precipitate, insoluble in excess' },
    { ion: 'Fe2+', resultAr: 'راسب أخضر لا يذوب في الزيادة', resultEn: 'green precipitate, insoluble in excess' },
    { ion: 'Fe3+', resultAr: 'راسب بني محمر لا يذوب في الزيادة', resultEn: 'red brown precipitate, insoluble in excess' },
    { ion: 'Zn2+', resultAr: 'راسب أبيض يذوب في الزيادة', resultEn: 'white precipitate, soluble in excess' },
    { ion: 'Al3+', resultAr: 'راسب أبيض يذوب في الزيادة', resultEn: 'white precipitate, soluble in excess' },
    { ion: 'Ca2+', resultAr: 'راسب أبيض لا يذوب في الزيادة', resultEn: 'white precipitate, insoluble in excess' },
    { ion: 'NH4+', resultAr: 'مافيش راسب، وريحة نفاذة مع التسخين', resultEn: 'no precipitate, pungent gas on warming' }
  ];

  // The gas tests
  var GASES = [
    { gas: 'CO2', testAr: 'يعكر ماء الجير', testEn: 'turns limewater milky' },
    { gas: 'O2', testAr: 'يعيد إشعال شظية مشتعلة', testEn: 'relights a glowing splint' },
    { gas: 'H2', testAr: 'يحدث فرقعة مع شظية مشتعلة', testEn: 'pops with a lighted splint' },
    { gas: 'NH3', testAr: 'يحوّل ورقة عبّاد الشمس الحمراء لأزرق', testEn: 'turns damp red litmus blue' },
    { gas: 'Cl2', testAr: 'يبيّض ورقة عبّاد الشمس المبللة', testEn: 'bleaches damp litmus paper' },
    { gas: 'SO2', testAr: 'ريحة خانقة ويعكر ماء الجير', testEn: 'choking smell, turns limewater milky' }
  ];

  function copy(list) { return list.map(function (x) { return Object.assign({}, x); }); }

  function flameFor(ion) {
    var found = FLAME.filter(function (f) { return f.ion === String(ion).trim(); });
    if (!found.length) throw new Error('الأيون ' + ion + ' مش في جدول اختبار اللهب');
    return Object.assign({}, found[0]);
  }
  function hydroxideFor(ion) {
    var found = HYDROXIDE.filter(function (f) { return f.ion === String(ion).trim(); });
    if (!found.length) throw new Error('الأيون ' + ion + ' مش في جدول الهيدروكسيد');
    return Object.assign({}, found[0]);
  }
  function gasFor(gas) {
    var found = GASES.filter(function (g) { return g.gas === String(gas).trim().toUpperCase(); });
    if (!found.length) throw new Error('الغاز ' + gas + ' مش في جدول الاختبارات');
    return Object.assign({}, found[0]);
  }

  // A small seeded generator, so a quiz can be replayed and the tests are deterministic
  function rng(seed) {
    var s = Number(seed);
    if (!isFinite(s)) throw new Error('البذرة مش رقم');
    s = Math.abs(Math.floor(s)) % 2147483647;
    if (s === 0) s = 1;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  function shuffle(list, seed) {
    var a = list.slice(), r = rng(seed);
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Build a quiz: which ion or gas matches a given observation
  function quiz(kind, count, seed) {
    var howMany = Number(count === undefined ? 5 : count);
    if (!isFinite(howMany) || howMany < 1) throw new Error('عدد الأسئلة لازم يكون 1 على الأقل');
    var bank;
    if (kind === 'flame') bank = FLAME.map(function (f) { return { prompt: f.colourAr, answer: f.ion }; });
    else if (kind === 'hydroxide') bank = HYDROXIDE.map(function (f) { return { prompt: f.resultAr, answer: f.ion }; });
    else if (kind === 'gas') bank = GASES.map(function (g) { return { prompt: g.testAr, answer: g.gas }; });
    else throw new Error('نوع الاختبار لازم يكون flame أو hydroxide أو gas');
    var picked = shuffle(bank, seed === undefined ? 1 : seed).slice(0, Math.min(howMany, bank.length));
    return picked.map(function (q, i) { return { n: i + 1, prompt: q.prompt, answer: q.answer }; });
  }

  function score(answers, key) {
    if (!Array.isArray(answers) || !Array.isArray(key)) throw new Error('لازم تدخل الإجابات والمفتاح');
    if (answers.length !== key.length) throw new Error('عدد الإجابات لازم يساوي عدد الأسئلة');
    var right = 0;
    answers.forEach(function (a, i) {
      if (String(a).trim().toUpperCase() === String(key[i]).trim().toUpperCase()) right++;
    });
    return { right: right, total: key.length, percent: key.length ? right / key.length * 100 : null };
  }

  var api = {
    FLAME: FLAME,
    HYDROXIDE: HYDROXIDE,
    GASES: GASES,
    flameList: function () { return copy(FLAME); },
    hydroxideList: function () { return copy(HYDROXIDE); },
    gasList: function () { return copy(GASES); },
    flameFor: flameFor,
    hydroxideFor: hydroxideFor,
    gasFor: gasFor,
    shuffle: shuffle,
    quiz: quiz,
    score: score
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.IonTests = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);