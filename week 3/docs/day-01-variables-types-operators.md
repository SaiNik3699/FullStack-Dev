# Week 3, Day 1 — Variables, data types, operators

**Week 3 · Monday**

| | |
|---|---|
| **Learn** | Variables, data types, operators |
| **Do** | 10 console exercises |
| **Code** | `week 3/day1/` |

> Two weeks of HTML and CSS described a page. JavaScript is the first language here that *does* something — it has variables, types, and the ability to decide.

---

## 1 · Where JavaScript runs, and the console

JavaScript runs in two places: **in the browser** (every browser has an engine built in) and **on a server** via Node.js. Weeks 3 and 4 are browser-only; Node arrives in Week 7.

So the console *is* your workbench. Open it:

| | Mac | Windows / Linux |
|---|---|---|
| **Console directly** | `Cmd + Option + J` | `Ctrl + Shift + J` or `F12` |
| DevTools, last tab | `Cmd + Option + I` | `Ctrl + Shift + I` |

You can type straight into it. Try `2 + 2`, press Enter, and you have run JavaScript.

```javascript
console.log('text');        // the one you will use constantly
console.table(data);        // arrays and objects, as a real table
console.group('name');      // collapsible sections
console.error('problem');   // red, with a stack trace
```

### Loading a script

```html
<script src="exercises.js" defer></script>
```

`defer` means *download now, run after the HTML is parsed*. Without it the script runs before the elements exist, and anything looking for them finds nothing. Put scripts at the end of `<body>`, or use `defer`.

---

## 2 · Variables — let, const, and never var

```javascript
let score = 10;        // can be reassigned
score = 20;            // fine

const NAME = 'Nikhil'; // cannot be reassigned
NAME = 'other';        // TypeError

var old = 1;           // don't
```

| | `const` | `let` | `var` |
|---|---|---|---|
| Reassign | No | Yes | Yes |
| Scope | Block `{ }` | Block `{ }` | **Function** |
| Redeclare | No | No | **Yes** — silently |

> **Use `const` by default. Switch to `let` only when you must reassign. Never use `var`.**

`var` ignores block scope, which is a real source of bugs:

```javascript
if (true) { var a = 1; let b = 2; }
console.log(a);   // 1        -- var leaked out of the block
console.log(b);   // ReferenceError -- let stayed in
```

### const is not "immutable"

This catches everyone:

```javascript
const settings = { theme: 'dark' };
settings.theme = 'light';   // ALLOWED  -- the object was mutated
settings = {};              // TypeError -- the binding was reassigned
```

`const` stops you **pointing the name somewhere else**. It does not freeze what the name points *at*. For that you need `Object.freeze()`.

---

## 3 · The seven primitive types

```javascript
typeof 42                  // "number"
typeof 'text'              // "string"
typeof true                // "boolean"
typeof undefined           // "undefined"
typeof 9007199254740993n   // "bigint"
typeof Symbol('id')        // "symbol"
typeof null                // "object"   <-- WRONG
```

Everything else — arrays, objects, functions, dates — is an **object**.

### typeof null is a bug

`null` is a primitive, but `typeof` reports `"object"`. It is a mistake from JavaScript's first week in 1995, and fixing it would break too much of the web. Test with `=== null` instead.

---

## 4 · Numbers

There is **one** number type. No separate integer and float.

```javascript
typeof 7      // "number"
typeof 7.5    // "number"

0.1 + 0.2             // 0.30000000000000004
0.1 + 0.2 === 0.3     // false
```

That is not a JavaScript flaw — it is how binary floating point works in every language. Compare with a tolerance, or work in whole units (store money as paise, not rupees).

```javascript
10 / 0         // Infinity
'abc' * 2      // NaN
typeof NaN     // "number"   -- NaN *is* a number
NaN === NaN    // false      -- the only value unequal to itself
Number.isNaN('abc' * 2)   // true   <-- how you actually test
```

---

## 5 · Strings

```javascript
const first = 'Rudraraju';
const last  = 'Sai Nikhil Varma';

first + ' ' + last           // concatenation
`${first} ${last}`           // template literal -- backticks and ${}
```

**Template literals** are the modern choice: they interpolate, span multiple lines, and avoid a forest of `+` signs.

```javascript
first.length        // 9
first[0]            // "R"
first.toUpperCase() // "RUDRARAJU"
first               // "Rudraraju"   <-- UNCHANGED
```

> **Strings are immutable.** Every string method returns a *new* string. None of them edits the original.

---

## 6 · Booleans, truthy and falsy

Every value behaves as true or false when a boolean is needed. There are exactly **eight falsy values**:

```
false    0    -0    0n    ""    null    undefined    NaN
```

**Everything else is truthy**, including the ones that surprise people:

```javascript
Boolean('0')   // true   -- a non-empty string
Boolean(' ')   // true   -- a space is not empty
Boolean([])    // true   -- an empty array
Boolean({})    // true   -- an empty object
```

That last pair matters later: `if (myArray)` is always true, even when empty. Check `myArray.length` instead.

---

## 7 · null vs undefined

```javascript
let notAssigned;              // undefined -- JavaScript set this
const empty = null;           // null      -- YOU set this
```

| | Means |
|---|---|
| `undefined` | Nobody has given this a value |
| `null` | This is deliberately empty |

```javascript
null == undefined    // true   -- loose equality treats them as the same
null === undefined   // false  -- different types
```

---

## 8 · Operators

```javascript
7 + 2    // 9
7 - 2    // 5
7 * 2    // 14
7 / 2    // 3.5      always a float -- no integer division
7 % 2    // 1        remainder -- the even/odd test
7 ** 2   // 49       exponent

2 + 3 * 4     // 14   * binds tighter than +
(2 + 3) * 4   // 20   brackets win
```

Shorthand you will see everywhere: `+=`, `-=`, `*=`, `/=`, and `++` / `--`.

---

## 9 · == vs === — the one that matters

```javascript
1 == '1'      // true    loose: converts the types first
1 === '1'     // false   strict: different types, done

0 == false    // true
'' == 0       // true
null == 0     // false   ...but null == undefined is true
```

The loose rules are a conversion table nobody memorises, and the bugs they cause are **silent** — nothing throws, you just get the wrong answer.

> **Always use `===` and `!==`.** The only common exception is `x == null`, which checks for `null` *or* `undefined` in one go.

---

## 10 · Type coercion

```javascript
'5' + 3      // "53"   + with a string means CONCATENATE
'5' - 3      // 2      - has no string meaning, so it converts
'5' * '2'    // 10     both converted
true + 1     // 2      true becomes 1
```

`+` is the odd one out: it is both addition *and* concatenation, and the string wins.

This is why a form input needs converting before arithmetic — **every value from an input is a string**:

```javascript
Number('5') + 3      // 8
parseInt('42px')     // 42     stops at the first non-digit
parseFloat('3.14')   // 3.14
```

---

## 11 · Logical operators, and ??

```javascript
a && b     // AND -- returns a if a is falsy, otherwise b
a || b     // OR  -- returns a if a is truthy, otherwise b
!a         // NOT
```

They **short-circuit**: `a && b` never evaluates `b` if `a` is already falsy.

```javascript
0 || 'fallback'      // "fallback"   || falls back on ANY falsy value
0 ?? 'fallback'      // 0            ?? only for null or undefined
null ?? 'fallback'   // "fallback"
```

> `??` is what you want when **0 or an empty string are legitimate values** — a quantity of zero, a blank note. `||` would wrongly replace them.

---

## 12 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| `TypeError: Assignment to constant` | Reassigned a `const` | Use `let`, or mutate the object instead |
| Changed a `const` object and it worked | `const` protects the binding, not the value | That is correct behaviour |
| `0.1 + 0.2 !== 0.3` | Binary floating point | Compare with a tolerance |
| `NaN === NaN` is false | NaN is unequal to everything | `Number.isNaN()` |
| `typeof null` says object | A 1995 bug | Test `=== null` |
| `'5' + 3` gives `"53"` | `+` concatenates with strings | `Number()` first |
| An empty array passed an `if` | `[]` is truthy | Check `.length` |
| A `0` got replaced by a default | `\|\|` treats 0 as falsy | Use `??` |
| Comparison true when it should be false | Used `==` | Use `===` |
| "Cannot read properties of null" | Script ran before the HTML | Add `defer` |

---

## 13 · Check yourself

1. When do you use `let` instead of `const`?
2. Why should you never use `var`?
3. Why can you change a property of a `const` object?
4. Name the seven primitive types.
5. Why does `typeof null` return `"object"`?
6. Why is `0.1 + 0.2 === 0.3` false?
7. How do you test whether a value is `NaN`?
8. List the eight falsy values.
9. What is the difference between `null` and `undefined`?
10. Why does `'5' + 3` give `"53"` but `'5' - 3` give `2`?
11. When would `??` be right and `||` wrong?
12. What does `defer` do on a `<script>` tag?

---

## 14 · Today's deliverable

- [ ] Ten exercises in `week 3/day1/exercises.js`
- [ ] Each one logs to the console
- [ ] `const` by default; `let` only where reassignment happens; no `var`
- [ ] At least one exercise on `typeof` and the primitive types
- [ ] At least one on `==` vs `===`
- [ ] At least one on coercion
- [ ] The script loaded with `defer`
- [ ] No errors in the console

**Then do this:** open the console and type the expressions yourself, one at a time. Guess the answer *before* pressing Enter. The ones you get wrong are the ones worth remembering — and almost everyone gets `'5' + 3`, `[] == false` and `typeof null` wrong the first time.

---

**Tomorrow — Day 2:** conditions and loops. `if`, `else`, `switch`, `for`, `while` — and FizzBuzz, the interview question that has outlived every framework.
