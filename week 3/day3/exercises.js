/* Week 3 · Day 3 — Functions, arrow functions, scope.
   Open the Console: Mac Cmd+Option+J, Windows Ctrl+Shift+J or F12.

   NOT today: array methods (Thursday) or objects (Friday). Where a utility
   below would normally use .map(), it uses a loop instead — tomorrow you
   will shorten these to one line each. */

const out = (title, ...lines) => {
  console.group(`%c${title}`, 'color:#0d7d74;font-weight:bold');
  let text = '';
  for (const line of lines) {
    console.log(line);
    text += String(line) + '\n';
  }
  console.groupEnd();
  const el = document.createElement('section');
  el.innerHTML = `<h3>${title}</h3><pre>${text.replace(/</g, '&lt;')}</pre>`;
  document.querySelector('#blocks').append(el);
};

/* ======================================================================
   1 · DECLARING A FUNCTION — three ways
   ====================================================================== */

// A DECLARATION. Hoisted: usable before the line it is written on.
function addDecl(a, b) { return a + b; }

// An EXPRESSION assigned to a const. NOT hoisted.
const addExpr = function (a, b) { return a + b; };

// An ARROW function. Also not hoisted.
// One expression and no braces = that expression is returned automatically.
const addArrow = (a, b) => a + b;

out('Three ways to write the same function',
  `declaration -> ${addDecl(2, 3)}`,
  `expression  -> ${addExpr(2, 3)}`,
  `arrow       -> ${addArrow(2, 3)}`,
  ``,
  `Only the DECLARATION is hoisted. Calling addExpr before its line throws`,
  `"Cannot access 'addExpr' before initialization".`);

/* Arrow syntax shortens as the function shrinks: */
const square   = (n) => n * n;   // one parameter: brackets optional
const sq2      = n => n * n;     // ...so this is the same
const greet    = () => 'hi';     // no parameters: brackets required
const withBody = n => {          // braces = a block, so `return` is required
  const doubled = n * 2;
  return doubled;
};

out('Arrow shorthand',
  `square(4)   -> ${square(4)}`,
  `sq2(4)      -> ${sq2(4)}`,
  `greet()     -> ${greet()}`,
  `withBody(4) -> ${withBody(4)}`,
  ``,
  `n => n * n      the expression IS the return value`,
  `n => { n * n }  braces make it a block — this returns undefined!`);

/* ======================================================================
   2 · PARAMETERS, DEFAULTS, REST, RETURN
   ====================================================================== */

// Default values are used only when the argument is undefined.
const tax = (amount, rate = 0.18) => amount * rate;

// ...rest collects every remaining argument.
const sum = (...numbers) => {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
};

// A function with no return gives back undefined.
const noReturn = () => { 'this value goes nowhere'; };

out('Parameters, defaults, rest, return',
  `tax(1000)        -> ${tax(1000)}      the default rate was used`,
  `tax(1000, 0.05)  -> ${tax(1000, 0.05)}       the argument wins`,
  `tax(1000, null)  -> ${tax(1000, null)}       null is NOT undefined, so no default`,
  `sum(1,2,3,4,5)   -> ${sum(1, 2, 3, 4, 5)}`,
  `noReturn()       -> ${noReturn()}`,
  ``,
  `Parameters are the names in the definition.`,
  `Arguments are the values you pass in.`);

/* ======================================================================
   3 · SCOPE
   ====================================================================== */

const outer = 'I am outside';

function scopeDemo() {
  const inner = 'I am inside';
  // Inner code can see outward. Outer code cannot see inward.
  return `${inner}, and I can still read: "${outer}"`;
}

let shadowed = 'global';
function shadowDemo() {
  let shadowed = 'local';    // a DIFFERENT variable that hides the outer one
  return shadowed;
}

if (true) {
  var leaks = 'var ignores the block';
  let stays = 'let respects it';
}

out('Scope — who can see what',
  `scopeDemo()  -> ${scopeDemo()}`,
  `shadowDemo() -> ${shadowDemo()}    (the outer one is still "${shadowed}")`,
  ``,
  `var leaked out of its block -> ${leaks}`,
  `let did not: reading "stays" here throws ReferenceError.`,
  ``,
  `Scope looks OUTWARD, never inward. A function can read the variables`,
  `around where it was WRITTEN — that is lexical scope.`);

/* A closure: the inner function keeps hold of `count` after makeCounter
   has finished running. This is what makes private state possible. */
function makeCounter() {
  let count = 0;                 // not reachable from outside
  return () => ++count;
}
const next = makeCounter();
const other = makeCounter();     // a separate, independent count

out('Closures',
  `next()  -> ${next()}`,
  `next()  -> ${next()}`,
  `next()  -> ${next()}`,
  `other() -> ${other()}   a second counter, with its own count`,
  ``,
  `count lives on because the returned function still refers to it.`,
  `Nothing outside makeCounter can read or change it.`);

/* ======================================================================
   4 · THE FIVE UTILITY FUNCTIONS
   Small, named, reusable. Each does ONE thing.
   ====================================================================== */

/** Capitalise the first letter, lower-case the rest. */
const capitalize = (text = '') =>
  text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

/** Hold a number inside a range. */
const clamp = (n, min, max) => {
  if (n < min) return min;      // an early return keeps this flat
  if (n > max) return max;      // instead of nesting if/else
  return n;
};

/** Format a number as Indian rupees. */
const formatINR = (amount = 0) =>
  '₹' + amount.toLocaleString('en-IN', { minimumFractionDigits: 2,
                                         maximumFractionDigits: 2 });

/** Turn a title into a URL-safe slug. */
const slugify = (text = '') =>
  text.toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, '')   // drop punctuation
      .replace(/\s+/g, '-')           // spaces become hyphens
      .replace(/-+/g, '-');           // collapse repeats

/** Initials from a full name. Thursday's .map() will shorten this. */
const initials = (fullName = '') => {
  let result = '';
  for (const word of fullName.trim().split(/\s+/)) {
    if (word) result += word[0].toUpperCase();
  }
  return result;
};

const cases = [
  ['capitalize("hYDERABAD")',        capitalize('hYDERABAD')],
  ['capitalize("")',                 `"${capitalize('')}"  (the default kept it safe)`],
  ['clamp(150, 0, 100)',             clamp(150, 0, 100)],
  ['clamp(-20, 0, 100)',             clamp(-20, 0, 100)],
  ['clamp(42, 0, 100)',              clamp(42, 0, 100)],
  ['formatINR(1234567.5)',           formatINR(1234567.5)],
  ['formatINR()',                    formatINR()],
  ['slugify("  Spring Boot & REST! ")', slugify('  Spring Boot & REST! ')],
  ['initials("Rudraraju Sai Nikhil Varma")', initials('Rudraraju Sai Nikhil Varma')],
  ['initials("  ada   lovelace ")',  initials('  ada   lovelace ')],
];

// The table at the top of the page is the on-page view of these.
// The console gets the same thing, column-aligned.
const tbody = document.querySelector('#utils tbody');
console.group('%cFive utility functions', 'color:#0d7d74;font-weight:bold');
for (const [call, result] of cases) {
  console.log(`${call.padEnd(42)} -> ${result}`);
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><code>${call.replace(/</g, '&lt;')}</code></td><td>${result}</td>`;
  tbody.append(tr);
}
console.groupEnd();

console.log('%cDay 3 done.', 'color:#0d7d74;font-weight:bold');
