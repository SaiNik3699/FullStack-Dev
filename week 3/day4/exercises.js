/* Week 3 · Day 4 — Arrays and array methods.
   Open the Console: Mac Cmd+Option+J, Windows Ctrl+Shift+J or F12.

   map, filter, reduce and find all take a FUNCTION as an argument.
   That is yesterday's lesson, cashed in. */

const out = (title, ...lines) => {
  console.group(`%c${title}`, 'color:#0d7d74;font-weight:bold');
  let text = '';
  for (const line of lines) { console.log(line); text += String(line) + '\n'; }
  console.groupEnd();
  const el = document.createElement('section');
  el.innerHTML = `<h3>${title}</h3><pre>${text.replace(/</g, '&lt;')}</pre>`;
  document.querySelector('#blocks').append(el);
};

// Yesterday's formatter, reused.
const formatINR = (amount = 0) =>
  '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 });

/* ======================================================================
   1 · THE BASICS
   ====================================================================== */

const stack = ['html', 'css', 'js'];

out('Arrays, index and length',
  `stack            -> ${JSON.stringify(stack)}`,
  `stack[0]         -> ${stack[0]}        counting starts at 0`,
  `stack[2]         -> ${stack[2]}`,
  `stack.length     -> ${stack.length}`,
  `stack[stack.length - 1] -> ${stack[stack.length - 1]}   the last one`,
  `stack.at(-1)     -> ${stack.at(-1)}         the same, more readable`,
  `stack[99]        -> ${stack[99]}  no error — just undefined`);

/* ======================================================================
   2 · MUTATING vs NOT
   This is the distinction that causes the most real bugs.
   ====================================================================== */

const original = ['a', 'b', 'c'];
const copy     = [...original];          // a real copy, via spread
const alias    = original;               // NOT a copy — the same array

alias.push('d');                         // changes `original` too

out('Copies and aliases',
  `original -> ${JSON.stringify(original)}   pushed through "alias"`,
  `alias    -> ${JSON.stringify(alias)}   same array, same contents`,
  `copy     -> ${JSON.stringify(copy)}       taken before the push`,
  ``,
  `const stops you REASSIGNING the name. It does not freeze the contents.`,
  `original = [] would throw. original.push('d') is allowed.`);

out('Which methods change the original?',
  `MUTATE:        push  pop  shift  unshift  splice  sort  reverse`,
  `RETURN A NEW:  map  filter  slice  concat  join  flat  [...spread]`,
  ``,
  `sort and reverse are the surprising ones — they are in the first list.`,
  `Sort a copy: [...items].sort(...)`);

/* ======================================================================
   3 · THE FOUR
   ====================================================================== */

const prices = [1899, 5499, 2799, 24999];

// map  — same length out, each item transformed
const withGST = prices.map(p => Math.round(p * 1.18));

// filter — fewer items out, each one unchanged
const affordable = prices.filter(p => p < 5000);

// find — ONE item, or undefined
const firstBig = prices.find(p => p > 10000);

// reduce — one value out, built up across the array
const total = prices.reduce((running, p) => running + p, 0);

out('map · filter · find · reduce',
  `prices      -> ${JSON.stringify(prices)}`,
  ``,
  `map(+18% GST)        -> ${JSON.stringify(withGST)}   ${prices.length} in, ${withGST.length} out`,
  `filter(< 5000)       -> ${JSON.stringify(affordable)}            ${prices.length} in, ${affordable.length} out`,
  `find(> 10000)        -> ${firstBig}                  one value, not an array`,
  `reduce(sum, 0)       -> ${total}                  one value`,
  ``,
  `map    = same length, each item changed`,
  `filter = same items, fewer of them`,
  `find   = the FIRST match, or undefined`,
  `reduce = many values in, one value out`);

/* How reduce actually works. Two arguments: the function, and the start. */
let trace = '';
[1, 2, 3, 4].reduce((acc, n) => {
  trace += `acc=${acc} n=${n} -> ${acc + n}\n`;
  return acc + n;
}, 0);

out('reduce, one pass at a time', trace.trimEnd(),
  ``,
  `The second argument (0) is the starting accumulator.`,
  `Leave it out and the FIRST item becomes the start — which breaks`,
  `on an empty array. Always pass it.`);

/* ======================================================================
   4 · THE REST OF THE TOOLBOX
   ====================================================================== */

out('The ones you will reach for next',
  `findIndex  -> ${prices.findIndex(p => p > 10000)}       position, or -1`,
  `some       -> ${prices.some(p => p > 20000)}    is ANY true?`,
  `every      -> ${prices.every(p => p > 1000)}    are ALL true?`,
  `includes   -> ${prices.includes(5499)}    exact value present?`,
  `indexOf    -> ${prices.indexOf(5499)}       position of a value`,
  `join       -> ${['a','b','c'].join(' · ')}    array -> string`,
  `sort       -> ${[...prices].sort((a, b) => a - b).join(', ')}`,
  ``,
  `sort() with no function compares as TEXT: [10, 9, 100] becomes`,
  `${JSON.stringify([10, 9, 100].sort())} — wrong. Numbers need (a, b) => a - b.`);

/* Yesterday's `initials` was a loop. Today it is one line. */
const initialsLoop = (name) => {
  let r = '';
  for (const w of name.trim().split(/\s+/)) { if (w) r += w[0].toUpperCase(); }
  return r;
};
const initials = (name) =>
  name.trim().split(/\s+/).map(w => w[0].toUpperCase()).join('');

out('Yesterday\'s loop, today\'s one-liner',
  `loop version  -> ${initialsLoop('Rudraraju Sai Nikhil Varma')}   (5 lines)`,
  `map version   -> ${initials('Rudraraju Sai Nikhil Varma')}   (1 line)`,
  `identical?    -> ${initialsLoop('ada lovelace') === initials('ada lovelace')}`,
  ``,
  `This is what array methods buy you: the loop machinery disappears`,
  `and what is left says what you meant.`);

/* ======================================================================
   5 · PROCESSING THE PRODUCT LIST
   ====================================================================== */

const inStock   = PRODUCTS.filter(p => p.stock > 0);
const soldOut   = PRODUCTS.filter(p => p.stock === 0);
const byId      = PRODUCTS.find(p => p.id === 'AU-401');
const missing   = PRODUCTS.find(p => p.id === 'XX-999');

// reduce: total value of everything on the shelves
const stockValue = PRODUCTS.reduce((sum, p) => sum + p.price * p.stock, 0);

// reduce: the dearest item — an accumulator need not be a number
const dearest = PRODUCTS.reduce((best, p) => (p.price > best.price ? p : best));

// reduce: count per category — an accumulator can be an object
const perCategory = PRODUCTS.reduce((tally, p) => {
  tally[p.category] = (tally[p.category] || 0) + 1;
  return tally;
}, {});

out('The catalogue',
  `total products   -> ${PRODUCTS.length}`,
  `in stock         -> ${inStock.length}`,
  `sold out         -> ${soldOut.length}  (${soldOut.map(p => p.name).join(', ')})`,
  `find AU-401      -> ${byId.name}`,
  `find XX-999      -> ${missing}   no match gives undefined, not an error`,
  ``,
  `stock value      -> ${formatINR(stockValue)}`,
  `dearest          -> ${dearest.name} at ${formatINR(dearest.price)}`,
  `per category     -> ${JSON.stringify(perCategory)}`);

/* Chaining: each method hands its array to the next. Read it top to bottom. */
const shortlist = PRODUCTS
  .filter(p => p.stock > 0)                       // only what we can ship
  .filter(p => p.price <= 25000)                  // within budget
  .filter(p => p.rating >= 4.2)                   // well reviewed
  .sort((a, b) => b.rating - a.rating)            // best first
  .map(p => `${p.name} — ${formatINR(p.price)} (${p.rating.toFixed(1)}★)`);

out('Chained: in stock, under ₹25,000, rated 4.2+, best first',
  ...shortlist,
  ``,
  `${PRODUCTS.length} products in, ${shortlist.length} out, in one readable chain.`,
  `A for loop doing this would need a condition, a push and a sort.`);

/* ======================================================================
   6 · RENDER THE TABLE
   map turns data into HTML. This is exactly what React does.

   Note `p.stock || '—'` below: 0 is falsy, so a sold-out item shows a dash.
   That is the Day 2 trap used DELIBERATELY. When you do want a real 0 to
   print, use `p.stock ?? '—'` instead — ?? only falls through on null and
   undefined, never on 0.
   ====================================================================== */

document.querySelector('#catalogue tbody').innerHTML = PRODUCTS
  .map(p => `<tr class="${p.stock === 0 ? 'out' : ''}">
       <td data-label="SKU"><code>${p.id}</code></td>
       <td data-label="Product">${p.name}</td>
       <td data-label="Category">${p.category}</td>
       <td data-label="Price"  class="num">${formatINR(p.price)}</td>
       <td data-label="Stock"  class="num">${p.stock || '—'}</td>
       <td data-label="Rating" class="num">${p.rating.toFixed(1)}</td>
     </tr>`)
  .join('');

document.querySelector('#summary').innerHTML = [
  ['Products',    PRODUCTS.length],
  ['In stock',    inStock.length],
  ['Sold out',    soldOut.length],
  ['Stock value', formatINR(stockValue)],
  ['Dearest',     dearest.name],
  ['Categories',  Object.keys(perCategory).length],
].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');

console.log('%cDay 4 done.', 'color:#0d7d74;font-weight:bold');
