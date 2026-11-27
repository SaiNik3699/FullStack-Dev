# Week 3, Day 2 — Conditions and loops

**Week 3 · Tuesday**

| | |
|---|---|
| **Learn** | Conditions, loops |
| **Do** | FizzBuzz, multiplication table |
| **Code** | `week 3/day2/` |

> Yesterday gave you values. Today the program starts to **decide** and to **repeat** — which is the point at which it stops being a calculator.

---

## 1 · if / else if / else

```javascript
if (hour < 12) {
  greeting = 'Good morning';
} else if (hour < 18) {
  greeting = 'Good afternoon';
} else {
  greeting = 'Good evening';
}
```

> **`else if` is only reached when every branch above it was false.**

That is why `hour = 14` gives "Good afternoon": `14 < 12` failed, so the next test ran. If you reversed the two conditions, every afternoon hour would match `< 18` first and nothing would ever say "Good morning".

**Order your conditions from most specific to least.**

### Braces

```javascript
if (x) doThing();              // legal
if (x) doThing(); andThis();   // andThis() runs ALWAYS -- not part of the if
```

Always use braces. The second line is the bug that caused Apple's "goto fail" TLS vulnerability in 2014.

---

## 2 · Conditions are just truthy tests

```javascript
if (name)              // true for any non-empty string
if (count > 0)         // explicit, and clearer
if (items.length)      // truthy when not zero
```

Remember yesterday's eight falsy values: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. **Everything else is truthy** — including `[]` and `{}`.

```javascript
if ([])        // runs! an empty array is truthy
if ([].length) // does not run -- this is what you meant
```

Combine with `&&`, `||` and `!`:

```javascript
if (age >= 18 && hasTicket)      // both
if (isAdmin || isOwner)          // either
if (!loggedIn)                   // not
```

---

## 3 · The ternary

```javascript
const period = hour < 12 ? 'am' : 'pm';
//             condition  ? ifTrue : ifFalse
```

Right for **one** either/or, especially when assigning. Wrong the moment you nest it:

```javascript
const label = a ? b ? 'x' : 'y' : c ? 'z' : 'w';   // unreadable. use if/else
```

---

## 4 · switch, and the fallthrough trap

`switch` compares with `===` against each `case`.

```javascript
switch (day) {
  case 6:
  case 7:
    kind = 'weekend';     // 6 falls through into 7, deliberately
    break;
  case 1:
    kind = 'Monday';
    break;
  default:
    kind = 'study day';
}
```

> **Without `break`, execution falls through into the next case.**

Stacking cases like `6` and `7` is the one time that is useful. Everywhere else a missing `break` is a silent bug: the right case matches, then the wrong one runs too.

`default` is the `else`. It does not have to be last, but it reads better there.

---

## 5 · for

```javascript
for (let i = 1; i <= 5; i++) {
  //   start    keep going  after each pass
}
```

Three parts, separated by semicolons, and they run in a specific order: **start** once, then **test**, then the body, then **after**, then test again.

### `<` or `<=`?

```javascript
for (let i = 0; i < 5; i++)    // 0 1 2 3 4   -- five passes
for (let i = 1; i <= 5; i++)   // 1 2 3 4 5   -- five passes
```

Both run five times. **Off-by-one errors come from mixing the two styles.** Arrays start at 0, so `i = 0; i < length` is the one you will use most from Thursday.

### `let`, not `var`

```javascript
for (let i = 0; i < 3; i++)   // a fresh i for each pass
for (var i = 0; i < 3; i++)   // ONE i, shared -- breaks with callbacks
```

---

## 6 · while and do...while

```javascript
let countdown = 3;
while (countdown > 0) {
  countdown--;        // forget this and the tab freezes
}

do { ... } while (false);   // runs ONCE, because the test is at the bottom
```

Use `for` when you know how many passes. Use `while` when you do not — "keep going until the user stops", "until the data runs out".

### Infinite loops

```javascript
while (true) { }           // the tab freezes
let i = 0;
while (i < 10) { }         // same -- i never changes
```

The page stops responding entirely; even the close button may not work. **Escape:** Chrome's own task manager (`Window → Task Manager`), or force-quit the tab. Every loop needs something inside it that moves the condition toward false.

---

## 7 · for...of and for...in

```javascript
for (const ch of 'LOOP')  { }   // VALUES  -- L, O, O, P
for (const k in object)   { }   // KEYS    -- the property names
```

| | Gives you | Use for |
|---|---|---|
| `for...of` | **Values** | Arrays, strings, anything iterable |
| `for...in` | **Keys** | Objects |

> Do not use `for...in` on an array. It gives you the *indexes as strings*, in no guaranteed order, and includes inherited properties.

---

## 8 · break and continue

```javascript
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;   // skip the rest of THIS pass
  if (i > 7) break;            // leave the loop entirely
}
```

| | Does |
|---|---|
| `continue` | Skip to the next pass |
| `break` | Stop looping now |

In a `switch`, `break` leaves the switch. In a loop, it leaves the loop. Inside a switch *within* a loop, it leaves only the switch — which surprises people.

---

## 9 · Nested loops

```javascript
for (let r = 1; r <= 12; r++) {        // outer: once per ROW
  for (let c = 1; c <= 12; c++) {      // inner: runs FULLY every row
    // r × c
  }
}
```

**The inner loop runs completely for every single pass of the outer one.** 12 × 12 = **144** passes, which is exactly how your multiplication table gets its 144 cells.

That multiplication is why nesting gets expensive fast: three nested loops over 1,000 items each is a billion passes.

---

## 10 · FizzBuzz, and why it is a real test

1 to 100. Multiples of 3 → `Fizz`, of 5 → `Buzz`, of both → `FizzBuzz`.

```javascript
if (i % 15 === 0)      label = 'FizzBuzz';
else if (i % 3 === 0)  label = 'Fizz';
else if (i % 5 === 0)  label = 'Buzz';
```

> **The whole trick is the order.**

Put the `% 15` test last and 15 matches `i % 3 === 0` first, prints `Fizz`, and the FizzBuzz branch is never reached. The program runs, throws nothing, and is quietly wrong for 6 of its 100 outputs.

`i % 15 === 0` works because a number divisible by both 3 and 5 is divisible by 15. Writing `i % 3 === 0 && i % 5 === 0` is equally correct and arguably clearer.

**Checking your answer:** 1 to 100 contains 33 multiples of 3 and 20 of 5, and 6 of 15. So the counts must be **27 Fizz, 14 Buzz, 6 FizzBuzz** — 33−6 and 20−6. Your page produces exactly that.

---

## 11 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| The tab froze | Infinite loop | The condition must change inside the loop |
| One pass too many or too few | Mixed `<` and `<=` | Pick a style and keep it |
| `switch` runs two cases | Missing `break` | Add it, unless falling through deliberately |
| FizzBuzz prints Fizz at 15 | `% 15` tested last | Test the combined case first |
| An empty array passed an `if` | `[]` is truthy | Check `.length` |
| `else if` branch never runs | An earlier condition is broader | Most specific first |
| Loop variable wrong in a callback | Used `var` | Use `let` |
| `for...in` on an array misbehaves | It yields keys, not values | Use `for...of` |
| A statement ran outside the `if` | No braces | Always use braces |
| `if (x = 5)` is always true | `=` assigns, `==` compares | Use `===` |

---

## 12 · Check yourself

1. When is an `else if` branch actually reached?
2. Why should you always use braces, even for one statement?
3. Why does `if ([])` run its block?
4. When is a ternary the right choice, and when not?
5. What happens in a `switch` without `break`?
6. Name the three parts of a `for` loop, in the order they run.
7. When would you choose `while` over `for`?
8. What makes a loop infinite, and how do you escape one?
9. What is the difference between `for...of` and `for...in`?
10. What is the difference between `break` and `continue`?
11. How many passes does a 12 × 12 nested loop make?
12. Why must FizzBuzz test 15 before 3?

---

## 13 · Today's deliverable

- [ ] `if` / `else if` / `else`, a ternary, and a `switch`
- [ ] `for`, `while`, `do...while` and `for...of`
- [ ] `break` and `continue` both used
- [ ] FizzBuzz, 1 to 100, with the combined case tested first
- [ ] A multiplication table built with nested loops
- [ ] Braces on every block, `let` in every loop, no `var`
- [ ] No errors in the console

**Then do this:** deliberately break FizzBuzz. Move the `% 15` test to the bottom, reload, and look at 15, 30 and 45 — they now say `Fizz`. Nothing errors. That is what a logic bug looks like: the program runs perfectly and gives the wrong answer, which is why you check output rather than trusting that it ran.

---

**Tomorrow — Day 3:** functions, arrow functions and scope. Everything you have written so far runs top to bottom, once. Functions let you name a piece of work and run it whenever you like.
