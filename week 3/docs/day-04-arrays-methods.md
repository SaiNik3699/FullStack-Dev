# Week 3, Day 4 — Arrays and array methods

**Week 3 · Thursday**

| | |
|---|---|
| **Learn** | Arrays; `map`, `filter`, `reduce`, `find` |
| **Do** | Process a product list |
| **Code** | `week 3/day4/` |

> Yesterday you learned to write functions. Today you hand those functions to **other** functions and let them do the looping. Every method below takes a function as an argument — which is why yesterday came first.

---

## 1 · An array is an ordered list

```javascript
const stack = ['html', 'css', 'js'];

stack[0];                    // 'html'  -- counting starts at 0
stack[2];                    // 'js'
stack.length;                // 3
stack[stack.length - 1];     // 'js'    -- the last one
stack.at(-1);                // 'js'    -- the same, more readable
stack[99];                   // undefined -- no error
```

Two things worth knowing immediately:

**Reading past the end is not an error.** `stack[99]` gives `undefined`. Nothing crashes — it crashes later, somewhere else, which is harder to find.

**`a[-1]` does not work.** It gives `undefined`, because `-1` is just a property name that was never set. Use `.at(-1)`.

And a gotcha for later:

```javascript
typeof [];          // "object"  -- not "array"!
Array.isArray([]);  // true      -- this is the real test
```

`typeof` cannot tell an array from an object. Use `Array.isArray()`.

---

## 2 · Copies and aliases

This causes more real bugs than everything else on this page combined.

```javascript
const original = ['a', 'b', 'c'];
const copy     = [...original];   // a real copy
const alias    = original;        // NOT a copy -- the same array

alias.push('d');

original;   // ['a','b','c','d']  <- changed!
alias;      // ['a','b','c','d']
copy;       // ['a','b','c']      <- taken before the push
```

`const alias = original` does not copy anything. It gives the same array a second name. Change it through either name and both see it.

> **`const` stops you reassigning the name. It does not freeze the contents.**

```javascript
const items = [1];
items.push(2);    // allowed -- the contents changed
items = [];       // TypeError: Assignment to constant variable
```

To copy: `[...array]`, or `array.slice()`.

---

## 3 · Which methods change the original?

Tested, not remembered — each of these was run against a real array and the array checked afterwards.

| Mutate the original | Return a new array |
|---|---|
| `push` `pop` `shift` `unshift` | `map` `filter` `slice` |
| `splice` | `concat` `join` `flat` |
| **`sort`** **`reverse`** | `[...spread]` |

`sort` and `reverse` are the surprising ones. They look like the others and are not:

```javascript
const prices = [3, 1, 2];
const sorted = prices.sort();   // prices is NOW [1,2,3] too

const safe = [...prices].sort(); // sort a copy
```

---

## 4 · map — same length, each item changed

```javascript
const prices  = [1899, 5499, 2799, 24999];
const withGST = prices.map(p => Math.round(p * 1.18));
// [2241, 6489, 3303, 29499]   -- 4 in, 4 out
```

`map` runs your function once per item and collects the **return values**. Same length, every time.

The callback receives three arguments — you will usually only use the first:

```javascript
['a','b'].map((item, index, wholeArray) => …);
//             'a'    0      ['a','b']
```

**The mistake everyone makes once:**

```javascript
[1,2,3].map(n => { n * 2; });   // [undefined, undefined, undefined]
```

Braces make a block, so the function returns nothing — and `map` faithfully collects three `undefined`s. No error. (If you inspect it with `JSON.stringify` it prints `[null,null,null]`, which is `JSON.stringify`'s own rendering of `undefined` in an array — the values really are `undefined`.)

`map` is also why `forEach` is less useful than it looks: `forEach` always returns `undefined`, so you cannot chain anything onto it.

---

## 5 · filter — same items, fewer of them

```javascript
prices.filter(p => p < 5000);   // [1899, 2799]
```

Your function must return `true` or `false` (or anything truthy/falsy). Items that pass are kept **unchanged** — `filter` never transforms anything.

**If nothing matches you get `[]`, not `undefined`.** An empty array is truthy, so this is wrong:

```javascript
if (results.filter(…)) { … }          // ALWAYS runs -- [] is truthy
if (results.filter(…).length) { … }   // what you meant
```

---

## 6 · find and findIndex — one item

```javascript
PRODUCTS.find(p => p.id === 'AU-401');    // the product object
PRODUCTS.find(p => p.id === 'XX-999');    // undefined
PRODUCTS.findIndex(p => p.id === 'XX-999'); // -1
```

`find` gives you the **first** match and stops looking. It returns the item itself, not an array.

| No match | Gives |
|---|---|
| `find` | `undefined` |
| `filter` | `[]` |
| `findIndex` | `-1` |
| `indexOf` | `-1` |

Use `find` when you expect one thing. Use `filter` when you expect several. `filter(…)[0]` works but reads worse and does more work.

---

## 7 · reduce — many values in, one value out

`reduce` is the one that takes a moment. It is also the most powerful.

```javascript
const total = prices.reduce((running, p) => running + p, 0);
```

Two arguments: **the function**, and **the starting value**. The function receives the running total ("accumulator") and the current item, and whatever it returns becomes the running total for the next pass.

One pass at a time, for `[1,2,3,4]` starting at `0`:

```
acc=0  n=1  -> 1
acc=1  n=2  -> 3
acc=3  n=3  -> 6
acc=6  n=4  -> 10
```

> **Always pass the starting value.**

Leave it out and the first item becomes the accumulator — which means `[].reduce((a,b) => a+b)` throws `TypeError: Reduce of empty array with no initial value`. With a starting value, `[].reduce((a,b) => a+b, 0)` quietly gives `0`, which is almost always what you want.

**The accumulator does not have to be a number.** This is where `reduce` earns its reputation:

```javascript
// an object: count per category
const perCategory = PRODUCTS.reduce((tally, p) => {
  tally[p.category] = (tally[p.category] || 0) + 1;
  return tally;
}, {});
// { Accessories: 5, Displays: 2, Computers: 1, Audio: 1, Furniture: 2, Storage: 1 }

// an item: the dearest product
const dearest = PRODUCTS.reduce((best, p) => (p.price > best.price ? p : best));
```

If you forget to `return` the accumulator, the next pass gets `undefined` and everything collapses. That is the single most common `reduce` bug.

---

## 8 · sort, carefully

```javascript
[10, 9, 100].sort();                 // [10, 100, 9]   <- wrong
[10, 9, 100].sort((a, b) => a - b);  // [9, 10, 100]   <- right
```

**`sort()` with no function converts everything to text and compares alphabetically.** `"100"` sorts before `"9"` because `"1"` comes before `"9"`. Numbers always need a comparator.

| Comparator | Order |
|---|---|
| `(a, b) => a - b` | numbers, ascending |
| `(a, b) => b - a` | numbers, descending |
| `(a, b) => a.localeCompare(b)` | text, properly |

**`sort` is stable.** Items that compare equal keep their original order — so sorting the catalogue by rating leaves the two 4.4-rated products in the order they appeared. You can rely on this.

And remember: `sort` mutates. Sort a copy.

---

## 9 · The rest of the toolbox

| Method | Gives | Example |
|---|---|---|
| `some` | `true` if **any** item passes | `prices.some(p => p > 20000)` |
| `every` | `true` if **all** items pass | `prices.every(p => p > 1000)` |
| `includes` | `true` if a value is present | `prices.includes(5499)` |
| `indexOf` | position, or `-1` | `prices.indexOf(5499)` |
| `join` | array → string | `['a','b'].join(' · ')` |
| `flat` | flattens nesting, one level | `[1,[2,[3]]].flat()` → `[1,2,[3]]` |
| `flatMap` | map, then flatten one level | `['a b'].flatMap(s => s.split(' '))` |
| `Array.from` | builds an array | `Array.from({length:4}, (_, i) => i*i)` → `[0,1,4,9]` |

Two details: `flat()` defaults to one level — use `flat(Infinity)` to go all the way down. And `includes` finds `NaN` while `indexOf` does not (`[NaN].indexOf(NaN)` is `-1`), because they use different equality rules.

---

## 10 · Chaining

Each method hands its array to the next, so a chain reads top to bottom as a description of what you want:

```javascript
const shortlist = PRODUCTS
  .filter(p => p.stock > 0)              // only what we can ship
  .filter(p => p.price <= 25000)         // within budget
  .filter(p => p.rating >= 4.2)          // well reviewed
  .sort((a, b) => b.rating - a.rating)   // best first
  .map(p => `${p.name} — ${formatINR(p.price)}`);
```

Twelve products in, six out, in one readable block. The equivalent `for` loop needs a condition, a `push`, a separate sort and a second loop to format.

**Filter early.** Each step only sees what survived the one before. Counting the actual callback runs in the chain above:

| Step | Items it examined |
|---|---|
| `filter` — in stock | 12 |
| `filter` — under ₹25,000 | 9 |
| `filter` — rated 4.2+ | 7 |
| `map` — format | 6 |

The first filter does the most work and every later step does less. Put the cheapest, most eliminating test first.

The cost: each link builds a new intermediate array. For a few hundred items this does not matter at all. For a few hundred thousand, one loop is faster. Write the chain first; optimise only if something is actually slow.

---

## 11 · The product list

Twelve products, six categories. Every figure below was recomputed with plain `for` loops to check the methods agreed.

| Question | Method | Answer |
|---|---|---|
| How many products? | `.length` | 12 |
| How many in stock? | `filter(p => p.stock > 0)` | 9 |
| How many sold out? | `filter(p => p.stock === 0)` | 3 |
| Find SKU `AU-401` | `find(p => p.id === 'AU-401')` | ANC headphones |
| Find SKU `XX-999` | `find(…)` | `undefined` |
| Total value on shelves | `reduce((s,p) => s + p.price*p.stock, 0)` | ₹7,80,872 |
| Dearest item | `reduce((best,p) => …)` | 15.6-inch laptop, ₹68,990 |
| Count per category | `reduce(…, {})` | 6 categories |

The shortlist — in stock, under ₹25,000, rated 4.2 or better, best first:

| Product | Price | Rating |
|---|---|---|
| ANC headphones | ₹18,999 | 4.7 |
| External SSD 1TB | ₹7,299 | 4.6 |
| 27-inch monitor | ₹24,999 | 4.5 |
| Laptop stand | ₹1,899 | 4.4 |
| Ergonomic chair | ₹12,499 | 4.4 |
| Desk lamp | ₹1,299 | 4.2 |

Laptop stand appears above Ergonomic chair because `sort` is stable and it came first in the catalogue.

---

## 12 · map builds the HTML too

```javascript
document.querySelector('#catalogue tbody').innerHTML = PRODUCTS
  .map(p => `<tr><td>${p.name}</td><td>${formatINR(p.price)}</td></tr>`)
  .join('');
```

Data in, HTML out, no loop. **This is exactly what React does** — a component that renders a list is a `.map()` over an array. You are three weeks from writing that for real, and it will look familiar.

Note the `.join('')` at the end: `map` gives you an *array* of strings, and assigning an array to `innerHTML` would insert commas between them.

One deliberate detail in the day's code:

```javascript
${p.stock || '—'}     // 0 is falsy, so sold-out shows a dash
${p.stock ?? '—'}     // ?? only catches null/undefined -- a real 0 prints
```

The first is the Day 2 falsy trap, used on purpose. When a genuine `0` should display, `??` is the operator you want.

---

## 13 · Yesterday's loop, today's one line

```javascript
// Wednesday
const initials = (name) => {
  let r = '';
  for (const w of name.trim().split(/\s+/)) { if (w) r += w[0].toUpperCase(); }
  return r;
};

// Thursday
const initials = (name) =>
  name.trim().split(/\s+/).map(w => w[0].toUpperCase()).join('');
```

Same output for every name tested. Five lines became one, and the loop machinery — the accumulator, the manual append — disappeared. What is left says what you meant rather than how to achieve it.

That is the whole argument for array methods.

---

## 14 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| `map` gives all `undefined` | `n => { n * 2 }` | Drop the braces, or `return` |
| Changing one array changed another | Alias, not a copy | `[...arr]` |
| The original got sorted | `sort` mutates | `[...arr].sort(…)` |
| `[10,9,100]` sorted wrong | No comparator | `(a, b) => a - b` |
| `Reduce of empty array…` | No starting value | Pass one |
| `reduce` gives `undefined` | Forgot to return the accumulator | Return it |
| `if (filter(…))` always runs | `[]` is truthy | Check `.length` |
| Expected an item, got an array | Used `filter`, wanted `find` | Use `find` |
| Commas appear in the HTML | Assigned an array to `innerHTML` | `.join('')` |
| `typeof arr` says `"object"` | `typeof` cannot see arrays | `Array.isArray()` |
| Can't chain after `forEach` | It returns `undefined` | Use `map` |
| A real `0` showed as a dash | `||` treats `0` as falsy | Use `??` |

---

## 15 · Check yourself

1. What does `stack[99]` give on a 3-item array, and why is that worse than an error?
2. Why does `const items = [1]; items.push(2);` work when `items` is `const`?
3. Which two of the common methods mutate, despite looking like the others?
4. What does `map` do with a callback that returns nothing?
5. When does `filter` give `undefined`?
6. What is the difference between `find` and `filter` when one item matches?
7. What are `reduce`'s two arguments, and what breaks without the second?
8. Can a `reduce` accumulator be an object? Give a use.
9. Why does `[10, 9, 100].sort()` give `[10, 100, 9]`?
10. What does it mean that `sort` is stable?
11. In a `.filter().map()` chain, which runs more times, and why?
12. Why does `.join('')` appear at the end of a `map` that builds HTML?

---

## 16 · Today's deliverable

- [ ] Index, `length` and `.at(-1)`
- [ ] A copy and an alias, with the difference demonstrated
- [ ] The mutating / non-mutating distinction
- [ ] `map`, `filter`, `find` and `reduce` each used on their own
- [ ] `reduce` with a number accumulator **and** an object accumulator
- [ ] A chain of at least three methods
- [ ] A product list rendered to HTML with `map` + `join('')`
- [ ] No errors in the console

**Then do this:** take any one of your chains and rewrite it as a `for` loop. Count the lines, then count the things you had to name that had nothing to do with the question — the index, the empty array, the `push`. That gap is what these methods remove, and it is why nearly all modern JavaScript is written this way.

---

**Tomorrow — Day 5:** objects, destructuring and JSON. You have been using objects all day without being told — every product in the catalogue is one.
