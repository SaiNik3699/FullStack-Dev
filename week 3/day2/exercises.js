/* Week 3 · Day 2 — Conditions and loops.
   Open the Console (Mac: Cmd+Option+J, Windows: Ctrl+Shift+J or F12).
   Everything prints there as well as rendering on the page.

   NOT today: functions (Wednesday), array methods (Thursday), objects
   (Friday). The two helpers below are a Wednesday preview — they only
   exist so output reaches the page. */

const out = (title, ...lines) => {
  console.group(`%c${title}`, 'color:#0d7d74;font-weight:bold');
  lines.forEach(l => console.log(l));
  console.groupEnd();
  const el = document.createElement('section');
  el.innerHTML = `<h3>${title}</h3><pre>${
    lines.map(String).join('\n').replace(/</g, '&lt;')}</pre>`;
  document.querySelector('#blocks').append(el);
};

/* ======================================================================
   1 · CONDITIONS
   ====================================================================== */

const hour = 14;
let greeting;

if (hour < 12) {
  greeting = 'Good morning';
} else if (hour < 18) {          // only reached when the first was false
  greeting = 'Good afternoon';
} else {
  greeting = 'Good evening';
}

// The ternary: condition ? whenTrue : whenFalse.
// Good for ONE either/or. Nest them and nobody can read it.
const period = hour < 12 ? 'am' : 'pm';

out('if / else if / else',
  `hour = ${hour}`,
  `greeting -> ${greeting}`,
  `ternary  -> ${period}`,
  ``,
  `else if is checked ONLY when every branch above it was false.`,
  `So order matters: put the most specific condition first.`);

/* switch compares with === against each case.
   WITHOUT `break` execution FALLS THROUGH into the next case — the single
   most common switch bug. Deliberate fallthrough (day 6 and 7 below) is
   the one time it is useful. */
const day = 6;
let kind;

switch (day) {
  case 6:
  case 7:
    kind = 'weekend';        // 6 falls through to 7, on purpose
    break;
  case 1:
    kind = 'Monday — study day';
    break;
  default:
    kind = 'study day';
}

out('switch',
  `day = ${day}  ->  ${kind}`,
  ``,
  `case 6 has no break, so it falls through into case 7.`,
  `That is deliberate here. Forget a break anywhere else and you get a bug`,
  `that is silent and very hard to see.`);

/* ======================================================================
   2 · LOOPS
   ====================================================================== */

// for: start, keep going while, do after each pass
let squares = '';
for (let i = 1; i <= 5; i++) {
  squares += `${i}² = ${i * i}   `;
}

// while: when you do not know how many passes you need
let countdown = 3, ticks = '';
while (countdown > 0) {
  ticks += `${countdown}… `;
  countdown--;                // forget this and the tab freezes
}

// do...while always runs at least once, because the test is at the bottom
let once = '';
do { once = 'ran once, even though the condition is false'; } while (false);

// for...of walks the VALUES of anything iterable — here, a string
let letters = '';
for (const ch of 'LOOP') letters += `${ch}.`;

out('for, while, do...while, for...of',
  `for      -> ${squares}`,
  `while    -> ${ticks}`,
  `do while -> ${once}`,
  `for...of -> ${letters}`,
  ``,
  `i++ runs AFTER each pass. Leave it out of a while loop and the`,
  `condition never changes — that is an infinite loop, and it freezes`,
  `the tab. Stop it with the browser's task manager, not patience.`);

// break leaves the loop entirely; continue skips to the next pass
let kept = '', stopped = '';
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;   // skip evens
  if (i > 7) break;            // give up past 7
  kept += i + ' ';
}
for (let i = 1; i <= 10; i++) { if (i === 4) { stopped = `stopped at ${i}`; break; } }

out('break and continue',
  `odds below 8 -> ${kept}`,
  `break        -> ${stopped}`,
  ``,
  `continue -> skip the rest of THIS pass, carry on looping.`,
  `break    -> leave the loop now.`);

/* ======================================================================
   3 · FIZZBUZZ
   1 to 100. Multiples of 3 -> Fizz, of 5 -> Buzz, of both -> FizzBuzz.
   ====================================================================== */

const fizz = document.querySelector('#fizzbuzz');
const fizzLog = [];

for (let i = 1; i <= 100; i++) {
  let label = i;
  let tone = '';

  // ORDER IS THE WHOLE TRICK. Test the combined case FIRST — put it last
  // and 15 matches `i % 3 === 0`, prints "Fizz", and never reaches it.
  if (i % 15 === 0)      { label = 'FizzBuzz'; tone = 'both'; }
  else if (i % 3 === 0)  { label = 'Fizz';     tone = 'fizz'; }
  else if (i % 5 === 0)  { label = 'Buzz';     tone = 'buzz'; }

  fizzLog.push(label);
  const cell = document.createElement('li');
  cell.textContent = label;
  if (tone) cell.className = tone;
  fizz.append(cell);
}

console.group('%cFizzBuzz 1–100', 'color:#0d7d74;font-weight:bold');
console.log(fizzLog.join(' '));
console.log('15 ->', fizzLog[14], '   45 ->', fizzLog[44], '   100 ->', fizzLog[99]);
console.groupEnd();

/* ======================================================================
   4 · MULTIPLICATION TABLE — a nested loop writing a real <table>
   The outer loop makes rows; for each row the inner loop makes cells.
   ====================================================================== */

const SIZE = 12;
const table = document.querySelector('#times');
let html = '<thead><tr><th>×</th>';

for (let c = 1; c <= SIZE; c++) html += `<th>${c}</th>`;
html += '</tr></thead><tbody>';

for (let r = 1; r <= SIZE; r++) {          // outer: one pass per ROW
  html += `<tr><th>${r}</th>`;
  for (let c = 1; c <= SIZE; c++) {        // inner: runs fully EVERY row
    html += `<td${r === c ? ' class="diag"' : ''}>${r * c}</td>`;
  }
  html += '</tr>';
}
table.innerHTML = html + '</tbody>';

console.group('%cMultiplication table', 'color:#0d7d74;font-weight:bold');
console.log(`${SIZE}×${SIZE} = ${SIZE * SIZE} cells, from ${SIZE * SIZE} inner passes`);
console.log('7 × 8 =', 7 * 8, ' | 12 × 12 =', SIZE * SIZE);
console.groupEnd();

console.log('%cDay 2 done.', 'color:#0d7d74;font-weight:bold');
