/* Week 3 · Day 6 — the runner.

   A build day has no new syntax. The job is to take five days of
   isolated exercises and make one thing out of them.

   So today the thing is a test runner: about eighty lines that take
   thirty solutions, run them against their own assertions, and report
   what passed. No framework — the roadmap has not introduced one yet,
   and writing it by hand is the point.

   Three pieces:
     deepEqual  — does the answer match, all the way down?
     show       — print a value honestly, including the ones JSON hides
     render     — draw the sheet and count the score
*/

/* ----------------------------------------------------------------
   1 · Comparing answers

   Object.is gets the primitives right, including the two that ===
   gets wrong: Object.is(NaN, NaN) is true, Object.is(0, -0) is false.
   Everything after that line is the recursive part.
   ---------------------------------------------------------------- */

const deepEqual = (a, b) => {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  return keysA.every((k) => deepEqual(a[k], b[k]));
};

/* ----------------------------------------------------------------
   2 · Printing a value honestly

   JSON.stringify is the obvious choice and the wrong one: it turns
   undefined into nothing at all, NaN and Infinity into null, and
   throws on a circular object. Day 4 ran into the first of those.
   So the awkward values are handled before JSON ever sees them.
   ---------------------------------------------------------------- */

const show = (v) => {
  if (typeof v === 'string')   return JSON.stringify(v);
  if (typeof v === 'function') return (v.name || 'anonymous') + '()';
  if (v === undefined)         return 'undefined';
  if (typeof v === 'number' && Number.isNaN(v)) return 'NaN';
  if (v === Infinity)          return 'Infinity';
  if (v === -Infinity)         return '-Infinity';
  try { return JSON.stringify(v); } catch { return String(v); }
};

/* ----------------------------------------------------------------
   3 · One assertion

   t for "test". Takes the expression as written, what it produced,
   and what it should have produced. Returns a plain object — no
   throwing, because a thrown assertion stops the other twenty-nine.
   ---------------------------------------------------------------- */

const t = (label, actual, expected) => ({
  label,
  actual,
  expected,
  pass: deepEqual(actual, expected),
});

/* Same thing for code that is supposed to blow up. */
const throws = (label, fn) => {
  let message = null;
  try { fn(); } catch (err) { message = err.constructor.name; }
  return {
    label,
    actual: message === null ? 'did not throw' : message,
    expected: 'throws',
    pass: message !== null,
  };
};

/* ----------------------------------------------------------------
   4 · The sheet

   EXERCISES is filled by exercises.js. Each entry is an object:
     n, topic, title, brief, solution, checks
   solution is the function itself, so solution.toString() prints
   the exact source that just ran. The code on screen cannot drift
   away from the code being tested, because they are one object.
   ---------------------------------------------------------------- */

const EXERCISES = [];

const exercise = (spec) => EXERCISES.push(spec);

const TOPICS = {
  types:     'Types & operators',
  flow:      'Conditions & loops',
  functions: 'Functions & scope',
  arrays:    'Arrays',
  objects:   'Objects & spread',
};

/* ----------------------------------------------------------------
   5 · Running one exercise

   checks() is handed the solution rather than closing over it, so an
   exercise can never accidentally test a different function from the
   one printed above its results.
   ---------------------------------------------------------------- */

const runOne = (spec) => {
  let results;
  try {
    results = spec.checks(spec.solution);
  } catch (err) {
    results = [{
      label: 'the exercise itself threw',
      actual: err.message,
      expected: 'no error',
      pass: false,
    }];
  }
  return { ...spec, results, pass: results.every((r) => r.pass) };
};

/* ----------------------------------------------------------------
   6 · Drawing it

   escape() matters: every brief and every value goes into innerHTML,
   and several exercises hand back strings containing < and >.
   ---------------------------------------------------------------- */

const escape = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const rowHTML = (r) => `
  <tr class="${r.pass ? 'ok' : 'bad'}">
    <td class="mark">${r.pass ? '&check;' : '&times;'}</td>
    <td class="expr"><code>${escape(r.label)}</code></td>
    <td class="got"><code>${escape(show(r.actual))}</code></td>
    <td class="want"><code>${escape(show(r.expected))}</code></td>
  </tr>`;

const cardHTML = (ex) => `
  <article class="ex ${ex.pass ? 'ok' : 'bad'}" data-topic="${ex.topic}">
    <header>
      <span class="n">${String(ex.n).padStart(2, '0')}</span>
      <h3>${escape(ex.title)}</h3>
      <span class="topic">${TOPICS[ex.topic]}</span>
      <span class="verdict">${ex.pass ? 'passing' : 'failing'}</span>
    </header>
    <p class="brief">${ex.brief}</p>
    <pre class="src"><code>${escape(ex.solution.toString())}</code></pre>
    <table class="checks">
      <thead>
        <tr>
          <th></th><th>Expression</th><th>Got</th><th>Expected</th>
        </tr>
      </thead>
      <tbody>${ex.results.map(rowHTML).join('')}</tbody>
    </table>
  </article>`;

/* ----------------------------------------------------------------
   7 · Go

   Everything above is definitions. This is the only part that runs
   on its own, and it waits for exercises.js to have filled the array.
   ---------------------------------------------------------------- */

const render = () => {
  const run = EXERCISES.map(runOne);

  document.querySelector('#sheet').innerHTML = run.map(cardHTML).join('');

  const checks = run.flatMap((ex) => ex.results);
  const exPass = run.filter((ex) => ex.pass).length;
  const chPass = checks.filter((c) => c.pass).length;

  const board = document.querySelector('#score');
  board.classList.toggle('all-green', exPass === run.length);
  board.innerHTML = `
    <strong>${exPass} of ${run.length}</strong> exercises passing
    <span class="sep">·</span>
    <strong>${chPass} of ${checks.length}</strong> assertions
  `;

  /* The console gets the same numbers, in a table. */
  console.log(`%cWeek 3 · Day 6 — ${exPass}/${run.length} exercises, ` +
              `${chPass}/${checks.length} assertions`,
              'color:#0d7d74;font-weight:bold');
  console.table(run.map((ex) => ({
    '#': ex.n,
    topic: TOPICS[ex.topic],
    exercise: ex.title,
    checks: ex.results.length,
    pass: ex.pass,
  })));

  return { exPass, total: run.length, chPass, chTotal: checks.length };
};

/* ----------------------------------------------------------------
   8 · The topic filter

   Buttons, not a <select>, so the current topic is visible without
   opening anything. Hiding is a class on the card, so the score
   above never changes — filtering is a view, not a re-run.
   ---------------------------------------------------------------- */

const wireFilter = () => {
  const bar = document.querySelector('#filter');

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const want = button.dataset.topic;

    for (const b of bar.querySelectorAll('button')) {
      b.setAttribute('aria-pressed', String(b === button));
    }
    for (const card of document.querySelectorAll('.ex')) {
      const match = want === 'all' || card.dataset.topic === want;
      card.hidden = !match;
    }
  });
};

/* ----------------------------------------------------------------
   9 · Proof the ticks mean something

   A suite that has only ever been green proves nothing — it might
   not be running at all. So one deliberately wrong solution is kept
   alongside the thirty, and the page shows it failing on purpose.
   ---------------------------------------------------------------- */

const PROOF = [];

const proofCase = (spec) => PROOF.push(spec);

const renderProof = () => {
  const run = PROOF.map(runOne);
  document.querySelector('#proof').innerHTML = run.map(cardHTML).join('');
  return run;
};

/* ----------------------------------------------------------------
   10 · Start

   Nothing above this line runs on its own. exercises.js is loaded
   first, so EXERCISES is full by the time this fires.
   ---------------------------------------------------------------- */

const boot = () => {
  const score = render();
  const proof = renderProof();
  wireFilter();

  console.log(
    `%cProof case: ${proof.filter((p) => !p.pass).length} failing on purpose`,
    'color:#b3261e;font-weight:bold',
  );

  return score;
};

document.addEventListener('DOMContentLoaded', boot);
