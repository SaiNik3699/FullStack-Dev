/* Week 3 · Day 6 — thirty exercises.

   Six for each of the week's five days. Every one is a brief, a
   solution, and the assertions that prove the solution works. The
   source printed on the page comes from solution.toString(), so the
   code you read is literally the code that ran.

   Open the Console for the same results as a table.
*/

/* A fixture small enough to check by eye — used by 19 to 24. */
const ITEMS = [
  { sku: 'A1', name: 'Desk lamp',   price: 1299, stock:  4, kind: 'light' },
  { sku: 'B2', name: 'USB hub',     price: 2799, stock:  0, kind: 'tech'  },
  { sku: 'C3', name: 'Notebook',    price:  249, stock: 12, kind: 'paper' },
  { sku: 'D4', name: 'SSD 1TB',     price: 7299, stock:  2, kind: 'tech'  },
  { sku: 'E5', name: 'Pen set',     price:  599, stock:  7, kind: 'paper' },
  { sku: 'F6', name: 'Monitor arm', price: 3499, stock:  1, kind: 'tech'  },
];

/* ======================================================================
   A · TYPES AND OPERATORS            (Day 1)
   ====================================================================== */

exercise({
  n: 1,
  topic: 'types',
  title: 'A type name you can trust',
  brief: `<code>typeof null</code> returns <code>"object"</code> — a bug
    from 1995 that can never be fixed without breaking the web. Arrays
    report as objects too, and <code>NaN</code> reports as a number.
    Write the function <code>typeof</code> should have been.`,
  solution: function typeOf(value) {
    if (value === null) return 'null';
    if (Array.isArray(value)) return 'array';
    if (typeof value === 'number' && Number.isNaN(value)) return 'NaN';
    return typeof value;
  },
  checks: (typeOf) => [
    t(`typeOf(null)`, typeOf(null), 'null'),
    t(`typeOf([1, 2])`, typeOf([1, 2]), 'array'),
    t(`typeOf(NaN)`, typeOf(NaN), 'NaN'),
    t(`typeOf({})`, typeOf({}), 'object'),
    t(`typeOf('hi')`, typeOf('hi'), 'string'),
    t(`typeOf(undefined)`, typeOf(undefined), 'undefined'),
    t(`typeOf(typeOf)`, typeOf(typeOf), 'function'),
  ],
});

exercise({
  n: 2,
  topic: 'types',
  title: 'Turning text into a number, safely',
  brief: `<code>Number('')</code> is <code>0</code>.
    <code>Number(null)</code> is <code>0</code>.
    <code>parseInt('12px')</code> is <code>12</code>. All three are
    traps when the input came from a form. Return a number only when
    the whole string really is one, and <code>null</code> otherwise.`,
  solution: function toNumber(input) {
    if (typeof input === 'number') {
      return Number.isFinite(input) ? input : null;
    }
    if (typeof input !== 'string') return null;

    const trimmed = input.trim();
    if (trimmed === '') return null;

    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  },
  checks: (toNumber) => [
    t(`toNumber('42')`, toNumber('42'), 42),
    t(`toNumber('  7.5 ')`, toNumber('  7.5 '), 7.5),
    t(`toNumber('')`, toNumber(''), null),
    t(`toNumber('12px')`, toNumber('12px'), null),
    t(`toNumber(null)`, toNumber(null), null),
    t(`toNumber(NaN)`, toNumber(NaN), null),
    t(`toNumber(-3)`, toNumber(-3), -3),
  ],
});

exercise({
  n: 3,
  topic: 'types',
  title: 'What === should have been',
  brief: `<code>===</code> gets two things wrong:
    <code>NaN === NaN</code> is <code>false</code>, and
    <code>0 === -0</code> is <code>true</code>. Fix both without
    using <code>Object.is</code> — then check your answer against it.`,
  solution: function sameValue(a, b) {
    if (a !== a && b !== b) return true;              // both are NaN
    if (a === 0 && b === 0) return 1 / a === 1 / b;   // +0 vs -0
    return a === b;
  },
  checks: (sameValue) => [
    t(`sameValue(NaN, NaN)`, sameValue(NaN, NaN), true),
    t(`sameValue(0, -0)`, sameValue(0, -0), false),
    t(`sameValue(1, '1')`, sameValue(1, '1'), false),
    t(`sameValue('a', 'a')`, sameValue('a', 'a'), true),
    t(`sameValue(null, undefined)`, sameValue(null, undefined), false),
    t(`matches Object.is on NaN`,
      sameValue(NaN, NaN), Object.is(NaN, NaN)),
    t(`matches Object.is on -0`,
      sameValue(0, -0), Object.is(0, -0)),
  ],
});

exercise({
  n: 4,
  topic: 'types',
  title: 'Rounding money without the 0.1 + 0.2 problem',
  brief: `<code>0.1 + 0.2</code> is
    <code>0.30000000000000004</code>, because binary cannot write
    0.1 exactly — the same reason decimal cannot write 1/3. Round to
    a given number of places and the error disappears.`,
  solution: function roundTo(value, places = 2) {
    const factor = 10 ** places;
    return Math.round((value + Number.EPSILON) * factor) / factor;
  },
  checks: (roundTo) => [
    t(`0.1 + 0.2 (raw)`, 0.1 + 0.2, 0.30000000000000004),
    t(`roundTo(0.1 + 0.2)`, roundTo(0.1 + 0.2), 0.3),
    t(`roundTo(1234.5678, 2)`, roundTo(1234.5678, 2), 1234.57),
    t(`roundTo(2.5, 0)`, roundTo(2.5, 0), 3),
    t(`roundTo(1.005, 2)`, roundTo(1.005, 2), 1.01),
    t(`roundTo(99, 2)`, roundTo(99, 2), 99),
  ],
});

exercise({
  n: 5,
  topic: 'types',
  title: 'Exactly six things are falsy',
  brief: `<code>false</code>, <code>0</code>, <code>''</code>,
    <code>null</code>, <code>undefined</code> and <code>NaN</code>.
    Everything else is truthy — including <code>[]</code>,
    <code>{}</code> and the string <code>'0'</code>, which is where
    the bugs come from. Name the falsy value, or return
    <code>null</code> if it is truthy.`,
  solution: function falsyName(value) {
    if (value) return null;                   // truthy: nothing to name
    if (value === false) return 'false';
    if (value === 0) return 'zero';
    if (value === '') return 'empty string';
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    return 'NaN';                             // the only one left
  },
  checks: (falsyName) => [
    t(`falsyName(0)`, falsyName(0), 'zero'),
    t(`falsyName('')`, falsyName(''), 'empty string'),
    t(`falsyName(NaN)`, falsyName(NaN), 'NaN'),
    t(`falsyName(undefined)`, falsyName(undefined), 'undefined'),
    t(`falsyName([])  — empty array is TRUTHY`, falsyName([]), null),
    t(`falsyName({})  — empty object is TRUTHY`, falsyName({}), null),
    t(`falsyName('0') — the string is TRUTHY`, falsyName('0'), null),
  ],
});

exercise({
  n: 6,
  topic: 'types',
  title: 'Division that refuses to lie',
  brief: `JavaScript will not stop you dividing by zero — it hands
    back <code>Infinity</code>, or <code>NaN</code> for
    <code>0 / 0</code>, and the bad value spreads through every sum
    that touches it. Return <code>null</code> instead, once.`,
  solution: function safeDivide(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') return null;
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    if (b === 0) return null;
    return a / b;
  },
  checks: (safeDivide) => [
    t(`safeDivide(10, 4)`, safeDivide(10, 4), 2.5),
    t(`1 / 0 (raw)`, 1 / 0, Infinity),
    t(`safeDivide(1, 0)`, safeDivide(1, 0), null),
    t(`safeDivide(0, 0)`, safeDivide(0, 0), null),
    t(`safeDivide('10', 2)`, safeDivide('10', 2), null),
    t(`safeDivide(-9, 3)`, safeDivide(-9, 3), -3),
  ],
});

/* ======================================================================
   B · CONDITIONS AND LOOPS           (Day 2)
   ====================================================================== */

exercise({
  n: 7,
  topic: 'flow',
  title: 'FizzBuzz, as a function that returns',
  brief: `Day 2 printed it. A function that <em>returns</em> can be
    tested; one that prints can only be watched. Note the order: 15
    has to be checked before 3 and 5, or it never matches.`,
  solution: function fizzBuzz(limit) {
    const out = [];
    for (let i = 1; i <= limit; i += 1) {
      if (i % 15 === 0) out.push('FizzBuzz');
      else if (i % 3 === 0) out.push('Fizz');
      else if (i % 5 === 0) out.push('Buzz');
      else out.push(i);
    }
    return out;
  },
  checks: (fizzBuzz) => [
    t(`fizzBuzz(5)`, fizzBuzz(5), [1, 2, 'Fizz', 4, 'Buzz']),
    t(`fizzBuzz(15).at(-1)`, fizzBuzz(15).at(-1), 'FizzBuzz'),
    t(`fizzBuzz(15).length`, fizzBuzz(15).length, 15),
    t(`fizzBuzz(0)`, fizzBuzz(0), []),
    t(`numbers stay numbers`, fizzBuzz(2)[0], 1),
  ],
});

exercise({
  n: 8,
  topic: 'flow',
  title: 'A grade, and the boundaries that break it',
  brief: `An if/else chain stops at the first match, so the order is
    the logic. Every bug in a function like this lives on a boundary
    — which is where the assertions below are aimed.`,
  solution: function grade(score) {
    if (typeof score !== 'number' || Number.isNaN(score)) return null;
    if (score < 0 || score > 100) return null;
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  },
  checks: (grade) => [
    t(`grade(90)  — exactly on the line`, grade(90), 'A'),
    t(`grade(89.9)`, grade(89.9), 'B'),
    t(`grade(60)`, grade(60), 'D'),
    t(`grade(59.9)`, grade(59.9), 'F'),
    t(`grade(100)`, grade(100), 'A'),
    t(`grade(101) — out of range`, grade(101), null),
    t(`grade(-1)`, grade(-1), null),
    t(`grade('90') — a string, not a score`, grade('90'), null),
  ],
});

exercise({
  n: 9,
  topic: 'flow',
  title: 'Counting vowels with for...of',
  brief: `<code>for...of</code> walks the values of anything
    iterable, a string included. No index to get wrong, no
    <code>length</code> to read — which is why it is the loop to
    reach for first.`,
  solution: function countVowels(text) {
    let count = 0;
    for (const letter of String(text).toLowerCase()) {
      if ('aeiou'.includes(letter)) count += 1;
    }
    return count;
  },
  checks: (countVowels) => [
    t(`countVowels('Hyderabad')`, countVowels('Hyderabad'), 3),
    t(`countVowels('JavaScript')`, countVowels('JavaScript'), 3),
    t(`countVowels('AEIOU') — case ignored`, countVowels('AEIOU'), 5),
    t(`countVowels('rhythm') — y does not count`,
      countVowels('rhythm'), 0),
    t(`countVowels('')`, countVowels(''), 0),
  ],
});

exercise({
  n: 10,
  topic: 'flow',
  title: 'Primes, and stopping at the square root',
  brief: `Testing every number up to <code>n</code> works and is
    slow. If <code>n</code> has a factor above its square root, it
    must also have one below — so the loop can stop there. For
    1,000,003 that is 1,000 steps instead of a million.`,
  solution: function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let d = 3; d * d <= n; d += 2) {
      if (n % d === 0) return false;
    }
    return true;
  },
  checks: (isPrime) => [
    t(`isPrime(2)  — the only even prime`, isPrime(2), true),
    t(`isPrime(1)  — not prime, by definition`, isPrime(1), false),
    t(`isPrime(0)`, isPrime(0), false),
    t(`isPrime(-7)`, isPrime(-7), false),
    t(`isPrime(9)  — 3 x 3`, isPrime(9), false),
    t(`isPrime(97)`, isPrime(97), true),
    t(`isPrime(2.5) — not an integer`, isPrime(2.5), false),
    t(`isPrime(1000003)`, isPrime(1000003), true),
  ],
});

exercise({
  n: 11,
  topic: 'flow',
  title: 'Fibonacci, and swapping without a third variable',
  brief: `The line <code>[a, b] = [b, a + b]</code> is tomorrow's
    syntax used today: the right-hand side is built first, so both
    new values come from the old ones. Without it you need a
    temporary variable and the order starts to matter.`,
  solution: function fibTo(count) {
    const out = [];
    let a = 0;
    let b = 1;
    for (let i = 0; i < count; i += 1) {
      out.push(a);
      [a, b] = [b, a + b];
    }
    return out;
  },
  checks: (fibTo) => [
    t(`fibTo(0)`, fibTo(0), []),
    t(`fibTo(1)`, fibTo(1), [0]),
    t(`fibTo(8)`, fibTo(8), [0, 1, 1, 2, 3, 5, 8, 13]),
    t(`fibTo(10).at(-1)`, fibTo(10).at(-1), 34),
    t(`fibTo(12).length`, fibTo(12).length, 12),
  ],
});

exercise({
  n: 12,
  topic: 'flow',
  title: 'Leaving a loop the moment you have the answer',
  brief: `A loop that keeps going after it has found what it came
    for is doing work for nothing. <code>return</code> inside the
    loop leaves both the loop and the function at once — no
    <code>break</code>, no flag variable.`,
  solution: function firstDuplicate(items) {
    const seen = new Set();
    for (const item of items) {
      if (seen.has(item)) return item;
      seen.add(item);
    }
    return null;
  },
  checks: (firstDuplicate) => [
    t(`firstDuplicate([1, 2, 3, 2, 1])`,
      firstDuplicate([1, 2, 3, 2, 1]), 2),
    t(`firstDuplicate(['a', 'b', 'a'])`,
      firstDuplicate(['a', 'b', 'a']), 'a'),
    t(`firstDuplicate([1, 2, 3]) — none`,
      firstDuplicate([1, 2, 3]), null),
    t(`firstDuplicate([])`, firstDuplicate([]), null),
    t(`firstDuplicate([0, '0']) — 0 and '0' differ`,
      firstDuplicate([0, '0']), null),
  ],
});

/* ======================================================================
   C · FUNCTIONS AND SCOPE            (Day 3)
   ====================================================================== */

exercise({
  n: 13,
  topic: 'functions',
  title: 'A closure is a function that remembers',
  brief: `<code>count</code> is not on the object and not global.
    It lives in the call to <code>makeCounter</code>, and the three
    returned functions keep that call alive. Nothing outside can
    reach it — the first private variable of the week.`,
  solution: function makeCounter(start = 0) {
    let count = start;
    return {
      next:  () => (count += 1),
      value: () => count,
      reset: () => (count = start),
    };
  },
  checks: (makeCounter) => {
    const c = makeCounter();
    const d = makeCounter(100);
    return [
      t(`c.value() at the start`, c.value(), 0),
      t(`c.next()`, c.next(), 1),
      t(`c.next() again`, c.next(), 2),
      t(`c.value() remembers`, c.value(), 2),
      t(`d.value() — a separate counter`, d.value(), 100),
      t(`c is unaffected by d`, c.value(), 2),
      t(`c.reset()`, c.reset(), 0),
      t(`count is not reachable from outside`,
        typeof c.count, 'undefined'),
    ];
  },
});

exercise({
  n: 14,
  topic: 'functions',
  title: 'A function that only ever runs once',
  brief: `Taking a function and returning a new one is the whole
    idea behind middleware, event handlers and React hooks. This is
    the smallest useful example: send the welcome email once, no
    matter how many times the handler fires.`,
  solution: function once(fn) {
    let called = false;
    let result;
    return (...args) => {
      if (!called) {
        called = true;
        result = fn(...args);
      }
      return result;
    };
  },
  checks: (once) => {
    let runs = 0;
    const greet = once((name) => { runs += 1; return 'hi ' + name; });
    const first = greet('nikhil');
    const second = greet('someone else');
    return [
      t(`first call`, first, 'hi nikhil'),
      t(`second call returns the FIRST result`, second, 'hi nikhil'),
      t(`the wrapped function ran once`, runs, 1),
      t(`a third call changes nothing`, greet('x'), 'hi nikhil'),
      t(`still once`, runs, 1),
    ];
  },
});

exercise({
  n: 15,
  topic: 'functions',
  title: 'Remembering an answer instead of recomputing it',
  brief: `Same closure trick, different purpose: a
    <code>Map</code> that survives between calls. The key has to be
    built from the arguments, which is why
    <code>JSON.stringify</code> appears — and also why this version
    cannot cache a function or a circular object.`,
  solution: function memoize(fn) {
    const cache = new Map();
    return (...args) => {
      const key = JSON.stringify(args);
      if (cache.has(key)) return cache.get(key);
      const value = fn(...args);
      cache.set(key, value);
      return value;
    };
  },
  checks: (memoize) => {
    let runs = 0;
    const slowSquare = memoize((n) => { runs += 1; return n * n; });
    return [
      t(`slowSquare(9)`, slowSquare(9), 81),
      t(`ran once`, runs, 1),
      t(`slowSquare(9) again`, slowSquare(9), 81),
      t(`still ran once — it was cached`, runs, 1),
      t(`slowSquare(4) — a new argument`, slowSquare(4), 16),
      t(`ran twice now`, runs, 2),
    ];
  },
});

exercise({
  n: 16,
  topic: 'functions',
  title: 'Feeding one function into the next',
  brief: `<code>reduce</code> over functions instead of numbers.
    The accumulator is the value being passed along, and each step
    hands its result to the next — left to right, the way you read.`,
  solution: function pipe(...fns) {
    return (value) => fns.reduce((carried, fn) => fn(carried), value);
  },
  checks: (pipe) => {
    const double = (n) => n * 2;
    const addOne = (n) => n + 1;
    const toText = (n) => `= ${n}`;
    return [
      t(`pipe(double, addOne)(5)`, pipe(double, addOne)(5), 11),
      t(`pipe(addOne, double)(5) — order matters`,
        pipe(addOne, double)(5), 12),
      t(`pipe(double, addOne, toText)(5)`,
        pipe(double, addOne, toText)(5), '= 11'),
      t(`pipe()(7) — no functions, unchanged`, pipe()(7), 7),
      t(`pipe(double)(3)`, pipe(double)(3), 6),
    ];
  },
});

exercise({
  n: 17,
  topic: 'functions',
  title: 'The loop variable bug that let fixed',
  brief: `With <code>var</code>, the loop has one shared
    <code>i</code> and all three functions see its final value — so
    every adder adds 4. With <code>let</code>, each turn of the loop
    gets its own <code>i</code>. This one question has been asked in
    interviews for fifteen years.`,
  solution: function makeAdders() {
    const adders = [];
    for (let i = 1; i <= 3; i += 1) {
      adders.push((n) => n + i);
    }
    return adders;
  },
  checks: (makeAdders) => {
    const adders = makeAdders();

    /* The same loop written with var, to show the difference. */
    const broken = [];
    for (var j = 1; j <= 3; j += 1) {
      broken.push((n) => n + j);
    }

    return [
      t(`adders[0](10)`, adders[0](10), 11),
      t(`adders[1](10)`, adders[1](10), 12),
      t(`adders[2](10) — each kept its own i`, adders[2](10), 13),
      t(`with var: broken[0](10) is 14, not 11`, broken[0](10), 14),
      t(`with var: all three agree`, broken[2](10), broken[0](10)),
    ];
  },
});

exercise({
  n: 18,
  topic: 'functions',
  title: 'Fixing some arguments now, the rest later',
  brief: `Rest (<code>...preset</code>) collects arguments into an
    array; spread (<code>...preset</code> in the call) lays them back
    out. Same three dots, opposite jobs — which side of the
    <code>=</code> they are on decides which.`,
  solution: function partial(fn, ...preset) {
    return (...later) => fn(...preset, ...later);
  },
  checks: (partial) => {
    const add3 = (a, b, c) => a + b + c;
    const greet = (greeting, name) => `${greeting}, ${name}!`;
    const addBoth = partial(add3, 10, 100);
    return [
      t(`partial(add3, 1)(2, 3)`, partial(add3, 1)(2, 3), 6),
      t(`partial(add3, 1, 2)(3)`, partial(add3, 1, 2)(3), 6),
      t(`partial(add3)(1, 2, 3) — nothing preset`,
        partial(add3)(1, 2, 3), 6),
      t(`partial(greet, 'Hi')('Nikhil')`,
        partial(greet, 'Hi')('Nikhil'), 'Hi, Nikhil!'),
      t(`the preset function is reusable`, addBoth(1), 111),
      t(`...and reusable again`, addBoth(2), 112),
    ];
  },
});

/* ======================================================================
   D · ARRAYS                         (Day 4)
   ====================================================================== */

exercise({
  n: 19,
  topic: 'arrays',
  title: 'map — same length, different shape',
  brief: `<code>map</code> always returns an array the same length
    as the one it was given. If you want fewer, that is
    <code>filter</code>; if you want one, that is
    <code>reduce</code>. Forgetting to <code>return</code> inside
    the callback gives you an array of <code>undefined</code>.`,
  solution: function names(items) {
    return items.map((item) => item.name);
  },
  checks: (names) => [
    t(`names(ITEMS).length matches ITEMS`,
      names(ITEMS).length, ITEMS.length),
    t(`names(ITEMS)[0]`, names(ITEMS)[0], 'Desk lamp'),
    t(`names(ITEMS).at(-1)`, names(ITEMS).at(-1), 'Monitor arm'),
    t(`names([])`, names([]), []),
    t(`the original is untouched`, ITEMS[0].name, 'Desk lamp'),
  ],
});

exercise({
  n: 20,
  topic: 'arrays',
  title: 'filter, then map — a chain that reads as a sentence',
  brief: `Each link returns a new array, so they join end to end.
    Filter first and map second: there is no point reshaping rows
    you are about to throw away.`,
  solution: function affordable(items, budget) {
    return items
      .filter((item) => item.stock > 0)
      .filter((item) => item.price <= budget)
      .map((item) => item.name);
  },
  checks: (affordable) => [
    t(`affordable(ITEMS, 3000)`, affordable(ITEMS, 3000),
      ['Desk lamp', 'Notebook', 'Pen set']),
    t(`USB hub is excluded — stock is 0`,
      affordable(ITEMS, 3000).includes('USB hub'), false),
    t(`affordable(ITEMS, 100) — nothing cheap enough`,
      affordable(ITEMS, 100), []),
    t(`affordable(ITEMS, 99999) — everything in stock`,
      affordable(ITEMS, 99999).length, 5),
    t(`affordable([], 500)`, affordable([], 500), []),
  ],
});

exercise({
  n: 21,
  topic: 'arrays',
  title: 'reduce — many values into one',
  brief: `The second argument to <code>reduce</code> is the
    starting value, and leaving it off is the classic bug: on an
    empty array with no start, <code>reduce</code> throws instead
    of returning <code>0</code>.`,
  solution: function stockValue(items) {
    return items.reduce(
      (total, item) => total + item.price * item.stock,
      0,
    );
  },
  checks: (stockValue) => [
    t(`stockValue(ITEMS)`, stockValue(ITEMS), 30474),
    t(`stockValue([]) — the 0 start saves it`, stockValue([]), 0),
    t(`stockValue([ITEMS[2]]) — 249 x 12`,
      stockValue([ITEMS[2]]), 2988),
    t(`a zero-stock row adds nothing`,
      stockValue([ITEMS[1]]), 0),
    throws(`[].reduce((a, b) => a + b) with no start`,
      () => [].reduce((a, b) => a + b)),
  ],
});

exercise({
  n: 22,
  topic: 'arrays',
  title: 'find gives you the thing; filter gives you a list',
  brief: `<code>find</code> returns the first match itself and
    stops looking. <code>filter</code> always walks the whole array
    and always returns an array — possibly an empty one, which is
    truthy. Checking <code>if (filter(...))</code> is therefore
    always true, and is a bug.`,
  solution: function findBySku(items, sku) {
    return items.find((item) => item.sku === sku);
  },
  checks: (findBySku) => [
    t(`findBySku(ITEMS, 'C3').name`,
      findBySku(ITEMS, 'C3').name, 'Notebook'),
    t(`findBySku(ITEMS, 'ZZ') — nothing found`,
      findBySku(ITEMS, 'ZZ'), undefined),
    t(`filter for the same missing sku gives []`,
      ITEMS.filter((i) => i.sku === 'ZZ'), []),
    t(`and [] is truthy — the trap`,
      Boolean(ITEMS.filter((i) => i.sku === 'ZZ')), true),
    t(`find returns the object, not a copy`,
      findBySku(ITEMS, 'A1') === ITEMS[0], true),
  ],
});

exercise({
  n: 23,
  topic: 'arrays',
  title: 'groupBy — reduce into an object',
  brief: `The accumulator does not have to be a number. Start with
    <code>{}</code> and you can sort rows into buckets in one pass.
    This is what <code>GROUP BY</code> does in SQL, and what you
    will reach for constantly once you have data from an API.`,
  solution: function groupBy(items, keyOf) {
    return items.reduce((buckets, item) => {
      const key = keyOf(item);
      if (!buckets[key]) buckets[key] = [];
      buckets[key].push(item.name);
      return buckets;
    }, {});
  },
  checks: (groupBy) => {
    const byKind = groupBy(ITEMS, (item) => item.kind);
    return [
      t(`Object.keys(byKind)`, Object.keys(byKind),
        ['light', 'tech', 'paper']),
      t(`byKind.tech`, byKind.tech,
        ['USB hub', 'SSD 1TB', 'Monitor arm']),
      t(`byKind.paper`, byKind.paper, ['Notebook', 'Pen set']),
      t(`byKind.light.length`, byKind.light.length, 1),
      t(`groupBy([], ...)`, groupBy([], (i) => i.kind), {}),
    ];
  },
});

exercise({
  n: 24,
  topic: 'arrays',
  title: 'sort mutates — so copy before you sort',
  brief: `<code>map</code>, <code>filter</code> and
    <code>slice</code> all return something new.
    <code>sort</code> and <code>reverse</code> do not: they rearrange
    the array you handed them and return that same array. Copy with
    <code>[...items]</code> first, every time.`,
  solution: function sortedByPrice(items) {
    return [...items].sort((a, b) => a.price - b.price);
  },
  checks: (sortedByPrice) => {
    const before = ITEMS[0].name;
    const sorted = sortedByPrice(ITEMS);
    return [
      t(`cheapest first`, sorted[0].name, 'Notebook'),
      t(`dearest last`, sorted.at(-1).name, 'SSD 1TB'),
      t(`same number of rows`, sorted.length, ITEMS.length),
      t(`a NEW array came back`, sorted === ITEMS, false),
      t(`ITEMS was NOT rearranged`, ITEMS[0].name, before),
      t(`(a, b) => a - b, not a > b`,
        [10, 9, 1].sort((a, b) => a - b), [1, 9, 10]),
      t(`the default sort compares TEXT`,
        [10, 9, 1].slice().sort(), [1, 10, 9]),
    ];
  },
});

/* ======================================================================
   E · OBJECTS, DESTRUCTURING, SPREAD, TEMPLATE LITERALS   (Day 5)
   ====================================================================== */

exercise({
  n: 25,
  topic: 'objects',
  title: 'Destructuring in the parameter list',
  brief: `Pulling the fields apart where the arguments are declared
    does three jobs at once: it names what the function needs,
    renames anything awkward, and supplies defaults. The
    <code>= {}</code> at the end is what stops it throwing when
    called with nothing at all.`,
  solution: function summarise({
    name,
    price,
    stock = 0,
    kind: category = 'misc',
  } = {}) {
    return { name, price, stock, category, inStock: stock > 0 };
  },
  checks: (summarise) => [
    t(`summarise(ITEMS[0])`, summarise(ITEMS[0]), {
      name: 'Desk lamp', price: 1299, stock: 4,
      category: 'light', inStock: true,
    }),
    t(`stock 0 reads as out of stock`,
      summarise(ITEMS[1]).inStock, false),
    t(`a missing stock falls back to 0`,
      summarise({ name: 'X', price: 1 }).stock, 0),
    t(`kind was renamed to category`,
      summarise(ITEMS[2]).category, 'paper'),
    t(`a missing kind falls back to 'misc'`,
      summarise({ name: 'X', price: 1 }).category, 'misc'),
    t(`summarise() with no argument at all`,
      summarise().name, undefined),
  ],
});

exercise({
  n: 26,
  topic: 'objects',
  title: 'pick — the fields you meant to send',
  brief: `Handing a whole user object to the front end is how
    password hashes end up in an API response. Build the reply from
    a list of allowed keys instead of deleting the dangerous ones,
    so a new field is private until someone says otherwise.`,
  solution: function pick(source, keys) {
    const out = {};
    for (const key of keys) {
      if (key in source) out[key] = source[key];
    }
    return out;
  },
  checks: (pick) => {
    const user = {
      id: 7, name: 'Nikhil', email: 'n@example.com',
      passwordHash: '$2b$12$...', role: 'student',
    };
    return [
      t(`pick(user, ['id', 'name'])`, pick(user, ['id', 'name']),
        { id: 7, name: 'Nikhil' }),
      t(`the hash is not in the result`,
        'passwordHash' in pick(user, ['id', 'name', 'role']), false),
      t(`a key that does not exist is skipped`,
        pick(user, ['id', 'nope']), { id: 7 }),
      t(`pick(user, [])`, pick(user, []), {}),
      t(`the original is untouched`, Object.keys(user).length, 5),
    ];
  },
});

exercise({
  n: 27,
  topic: 'objects',
  title: 'Reading down a path that might not be there',
  brief: `<code>order.buyer.address.city</code> throws the moment
    <code>buyer</code> is missing, and API responses are missing
    things constantly. Optional chaining handles one level at a
    time; this handles a path given as a string.`,
  solution: function deepGet(source, path, fallback = undefined) {
    let current = source;
    for (const key of path.split('.')) {
      if (current === null || current === undefined) return fallback;
      current = current[key];
    }
    return current === undefined ? fallback : current;
  },
  checks: (deepGet) => {
    const order = {
      id: 'OD-9',
      buyer: { name: 'Nikhil', address: { city: 'Hyderabad' } },
    };
    const guest = { id: 'OD-10' };
    return [
      t(`deepGet(order, 'buyer.address.city')`,
        deepGet(order, 'buyer.address.city'), 'Hyderabad'),
      t(`deepGet(guest, 'buyer.address.city')`,
        deepGet(guest, 'buyer.address.city'), undefined),
      t(`with a fallback`,
        deepGet(guest, 'buyer.address.city', 'unknown'), 'unknown'),
      t(`deepGet(order, 'id')`, deepGet(order, 'id'), 'OD-9'),
      throws(`the plain version throws`,
        () => guest.buyer.address.city),
      t(`optional chaining is the built-in answer`,
        guest.buyer?.address?.city, undefined),
    ];
  },
});

exercise({
  n: 28,
  topic: 'objects',
  title: 'Spread copies one level, and only one',
  brief: `<code>{ ...base, ...patch }</code> is how every React
    state update is written, and the last mention of a key wins. But
    the copy is shallow: anything nested is still the same object,
    shared by both. That is the bug this exercise exists to show.`,
  solution: function merge(base, patch) {
    return { ...base, ...patch };
  },
  checks: (merge) => {
    const base = { a: 1, b: 2, nested: { deep: true } };
    const copy = merge(base, { b: 99, c: 3 });
    const deepCopy = structuredClone(base);
    return [
      t(`merge overrides b`, copy.b, 99),
      t(`merge adds c`, copy.c, 3),
      t(`merge keeps a`, copy.a, 1),
      t(`a NEW top-level object`, copy === base, false),
      t(`but nested is the SAME object — shallow`,
        copy.nested === base.nested, true),
      t(`structuredClone goes all the way down`,
        deepCopy.nested === base.nested, false),
      t(`{ b: 99, ...base } is overridden instead`,
        ({ b: 99, ...base }).b, 2),
    ];
  },
});

exercise({
  n: 29,
  topic: 'objects',
  title: 'Template literals, and the default that fills a gap',
  brief: `Backticks let the text read as text, with
    <code>${'${}'}</code> for the parts that change. No
    <code>+</code>, no quote-juggling, and newlines work as typed.
    The default on <code>qty</code> means one line of code covers
    both "two of these" and "one of these".`,
  solution: function line({ name, price, qty = 1 }) {
    return `${qty} x ${name} @ ₹${price} = ₹${price * qty}`;
  },
  checks: (line) => [
    t(`two of something`,
      line({ name: 'Pen set', price: 599, qty: 2 }),
      '2 x Pen set @ ₹599 = ₹1198'),
    t(`qty defaults to 1`,
      line({ name: 'SSD 1TB', price: 7299 }),
      '1 x SSD 1TB @ ₹7299 = ₹7299'),
    t(`qty: 0 is honoured — a default only fills undefined`,
      line({ name: 'USB hub', price: 2799, qty: 0 }),
      '0 x USB hub @ ₹2799 = ₹0'),
    t(`the result is a string`,
      typeof line({ name: 'X', price: 1 }), 'string'),
  ],
});

exercise({
  n: 30,
  topic: 'objects',
  title: 'The whole week in one function',
  brief: `Destructuring with defaults, <code>map</code>,
    <code>reduce</code>, a template literal and rounding — the five
    days, doing one job. Nothing is stored that can be calculated,
    so the subtotal and the total can never disagree with the lines
    above them.`,
  solution: function receipt({
    customer = 'Guest',
    items = [],
    gstRate = 0.18,
  } = {}) {
    const lines = items.map(({ name, price, qty = 1 }) =>
      `${name} x${qty} — ₹${price * qty}`);

    const subtotal = items.reduce(
      (sum, { price, qty = 1 }) => sum + price * qty,
      0,
    );

    const gst = Math.round(subtotal * gstRate);
    return { customer, lines, subtotal, gst, total: subtotal + gst };
  },
  checks: (receipt) => {
    const out = receipt({
      customer: 'Nikhil',
      items: [
        { name: 'Notebook', price: 249, qty: 2 },
        { name: 'Pen set', price: 599 },
      ],
    });
    const empty = receipt();
    return [
      t(`customer`, out.customer, 'Nikhil'),
      t(`lines`, out.lines,
        ['Notebook x2 — ₹498', 'Pen set x1 — ₹599']),
      t(`subtotal = 498 + 599`, out.subtotal, 1097),
      t(`gst at 18%, rounded`, out.gst, 197),
      t(`total`, out.total, 1294),
      t(`total is subtotal + gst, always`,
        out.total, out.subtotal + out.gst),
      t(`receipt() with nothing at all`, empty,
        { customer: 'Guest', lines: [], subtotal: 0, gst: 0, total: 0 }),
    ];
  },
});

/* ======================================================================
   THE PROOF CASE — deliberately wrong, and shown failing

   Thirty green ticks are worth nothing if the runner cannot go red.
   This is the same typeOf from exercise 1 with the null guard taken
   out — the 1995 bug left in place. It is not one of the thirty.
   ====================================================================== */

proofCase({
  n: 0,
  topic: 'types',
  title: 'On purpose: typeOf without the null guard',
  brief: `Exercise 1 with its first line deleted. Every assertion
    below is identical — only the solution changed. If this card is
    not red, the runner is not running.`,
  solution: function brokenTypeOf(value) {
    if (Array.isArray(value)) return 'array';
    if (typeof value === 'number' && Number.isNaN(value)) return 'NaN';
    return typeof value;                 // typeof null is 'object'
  },
  checks: (brokenTypeOf) => [
    t(`brokenTypeOf(null) — should be 'null'`,
      brokenTypeOf(null), 'null'),
    t(`brokenTypeOf([1, 2])`, brokenTypeOf([1, 2]), 'array'),
    t(`brokenTypeOf('hi')`, brokenTypeOf('hi'), 'string'),
  ],
});
