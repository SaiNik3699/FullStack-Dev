# Week 3, Day 3 — Functions, arrow functions and scope

**Week 3 · Wednesday**

| | |
|---|---|
| **Learn** | Functions, arrow functions, scope |
| **Do** | 5 utility functions |
| **Code** | `week 3/day3/` |

> Everything you have written so far runs top to bottom, once. A function lets you **name** a piece of work and run it whenever you like, with different inputs. This is the first real tool you have for stopping a program from growing into one long script.

---

## 1 · What a function is

A function is a named block of steps that takes values in and hands a value back.

```javascript
function addDecl(a, b) {
  return a + b;
}

addDecl(2, 3);   // 5
addDecl(10, 7);  // 17
```

Three things are worth naming precisely, because the words get used loosely:

| Term | Meaning |
|---|---|
| **Declaration** | Writing the function |
| **Call** (or invocation) | Running it — the `()` |
| **Parameter** | The name in the definition: `a`, `b` |
| **Argument** | The value you pass in: `2`, `3` |

`addDecl` is the function. `addDecl(2, 3)` is the *result* of running it. Leave off the brackets and you get the function itself, not its answer — which is occasionally what you want, and is the subject of section 11.

---

## 2 · Three ways to write the same function

```javascript
// 1. A DECLARATION
function addDecl(a, b) { return a + b; }

// 2. An EXPRESSION assigned to a const
const addExpr = function (a, b) { return a + b; };

// 3. An ARROW function
const addArrow = (a, b) => a + b;
```

All three return `5` for `(2, 3)`. They differ in two ways that matter: **hoisting** (section 3) and how short they can get (section 4).

Which should you write? **Arrow functions, most of the time.** They are what modern JavaScript and React code is built from. Declarations are still correct and still common — use whichever reads better in the moment, but be able to recognise all three, because every codebase you open will mix them.

---

## 3 · Hoisting — the real difference

A function **declaration** is moved to the top of its scope before the code runs, *body and all*. So this works:

```javascript
sayHi();                      // "hi" -- works
function sayHi() { return 'hi'; }
```

A function **expression** or **arrow** assigned to `const` is not:

```javascript
sayBye();                     // ReferenceError
const sayBye = () => 'bye';
```

> **`ReferenceError: Cannot access 'sayBye' before initialization`**

That is the exact message. It is a good error — it tells you precisely what went wrong. Compare it with `var`, which hoists the *name* but not the *value*:

```javascript
console.log(v);   // undefined -- no error, which is worse
var v = 1;
```

`var` hands you `undefined` and lets the program keep running until something downstream breaks confusingly. `const` and `let` stop you at the line that is actually wrong. That gap — between a silent `undefined` and a loud error — is most of the reason `var` is no longer used.

The window where a `let` or `const` exists but cannot be read yet has a name: the **temporal dead zone**.

---

## 4 · Arrow functions, shortened

Arrow syntax gets shorter as the function gets smaller. All four of these are legal:

```javascript
const square   = (n) => { return n * n; };  // full form
const square2  = (n) => n * n;              // one expression: implicit return
const square3  =  n  => n * n;              // one parameter: brackets optional
const greet    = ()  => 'hi';               // no parameters: brackets required
```

**The rule that catches everyone:**

```javascript
n => n * n        // returns n * n
n => { n * n }    // returns undefined
```

Braces turn the body into a **block**, and a block needs an explicit `return`. Without one the function returns `undefined` — no error, no warning, just a wrong answer further down. Verified: `(n => { n * n })(4)` is `undefined`.

Two smaller facts worth knowing:

- `typeof` any function is `"function"`.
- An arrow gets its `.name` from the `const` you assign it to — `myArrow.name` is `"myArrow"`. Useful in stack traces.

Arrow functions also treat `this` differently from declarations. That difference does not matter until you write objects and classes, so it is parked until then — just know the difference exists.

---

## 5 · Parameters, defaults and arguments

A **default** is used only when the argument is `undefined`:

```javascript
const tax = (amount, rate = 0.18) => amount * rate;

tax(1000);          // 180   -- default used
tax(1000, 0.05);    // 50    -- argument wins
tax(1000, undefined); // 180 -- explicitly undefined, so default used
tax(1000, null);    // 0     -- null is NOT undefined, so NO default
```

That last line is the trap. `null` is a real value, so it is passed through, and `1000 * null` is `0`. If data arrives from a database or an API with a `null` in it, defaults will not save you.

A default may refer to an **earlier** parameter, but not a later one:

```javascript
((a, b = a * 2) => b)(5);     // 10  -- fine
((a = b, b = 2) => a)();      // ReferenceError
```

Parameters are read left to right, so `b` genuinely does not exist yet in the second line.

---

## 6 · Rest parameters

`...rest` collects every remaining argument into an array:

```javascript
const sum = (...numbers) => {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
};

sum(1, 2, 3, 4, 5);   // 15
sum();                // 0
```

It must be the last parameter. (Arrow functions have no `arguments` object — `arguments` inside an arrow is a `ReferenceError`. `...rest` is the replacement, and it is better anyway, because it gives you a real array.)

---

## 7 · return

`return` does two things at once: it hands back a value, **and it stops the function immediately**.

```javascript
const noReturn = () => { 'this value goes nowhere'; };
noReturn();   // undefined
```

A function with no `return` gives `undefined`. That is fine when the function exists to *do* something rather than to *compute* something — but if you expected a value and got `undefined`, a missing `return` is the first thing to check.

Stopping early is a feature, not a side effect. Use it:

```javascript
// Nested -- harder to follow as it grows
const clampNested = (n, min, max) => {
  if (n < min) { return min; } else { if (n > max) { return max; } else { return n; } }
};

// Flat -- same logic, three exits
const clamp = (n, min, max) => {
  if (n < min) return min;
  if (n > max) return max;
  return n;
};
```

**Return early.** Handle the odd cases first and let the normal path fall through to the bottom unindented. Every level of nesting you remove is one less thing to hold in your head.

---

## 8 · Scope — who can see what

Scope is the answer to "where can this variable be read?"

```javascript
const outer = 'I am outside';

function scopeDemo() {
  const inner = 'I am inside';
  return `${inner}, and I can still read: "${outer}"`;   // works
}

scopeDemo();
inner;        // ReferenceError -- outer code cannot see in
```

> **Scope looks outward, never inward.**

A function can read the variables surrounding the place where it was **written**. That is called **lexical scope** — "lexical" meaning it is decided by where the code sits on the page, not by who calls it. You can work out every variable a function can see just by reading outward from it.

There are three kinds:

| Scope | Created by | Visible to |
|---|---|---|
| **Global** | Declared at the top level | Everything |
| **Function** | Any function body | That function and anything inside it |
| **Block** | Any `{ }` — `if`, `for`, a bare block | That block and anything inside it |

Block scope is where `var` breaks down:

```javascript
if (true) {
  var leaks = 'var ignores the block';
  let stays = 'let respects it';
}

leaks;   // "var ignores the block" -- it escaped
stays;   // ReferenceError -- correct
```

`var` is scoped to the whole **function**, not the block. `let` and `const` are scoped to the block. This is the second reason not to use `var`.

---

## 9 · Shadowing

An inner variable with the same name **hides** the outer one. It does not change it.

```javascript
let shadowed = 'global';

function shadowDemo() {
  let shadowed = 'local';   // a DIFFERENT variable
  return shadowed;          // "local"
}

shadowDemo();   // "local"
shadowed;       // "global" -- untouched
```

This is legal and sometimes useful, but it is also a reliable source of confusion: you change a variable, nothing happens, and it takes ten minutes to notice you changed the wrong one. If two variables in sight of each other mean different things, give them different names.

---

## 10 · Closures

A function keeps hold of the scope it was written in — even after the outer function has finished running.

```javascript
function makeCounter() {
  let count = 0;          // not reachable from outside
  return () => ++count;
}

const next  = makeCounter();
const other = makeCounter();   // separate, with its own count

next();    // 1
next();    // 2
next();    // 3
other();   // 1  -- independent
```

`makeCounter` returned and finished. `count` should be gone. It is not — the returned arrow still refers to it, so it stays alive. That is a **closure**.

Two things follow, and both are the point:

1. **`count` is genuinely private.** Nothing outside `makeCounter` can read or change it. There is no syntax that reaches it.
2. **Each call makes a fresh one.** `next` and `other` do not share a counter.

Closures sound academic on the day you meet them and then turn out to be everywhere — every React hook, every event handler that remembers something, every "run this once" guard is a closure.

---

## 11 · Functions are values

This is the idea that makes the rest of JavaScript make sense. A function is a value like a number or a string, so it can be **assigned**, **passed** and **returned**:

```javascript
const f   = n => n + 1;
const g   = f;                     // assigned to another name
const run = (fn, x) => fn(x);      // passed INTO a function
const make = () => (x => x * 3);   // returned FROM a function

g(1);        // 2
run(f, 1);   // 2
make()(3);   // 9
```

A function that takes or returns another function is called a **higher-order function**. You have already used them without noticing — `addEventListener` takes a function; so does `setTimeout`. Tomorrow's `.map()`, `.filter()` and `.reduce()` are all higher-order, which is why today comes first.

Note `make()(3)`: the first `()` runs `make` and gets a function back, the second `()` runs *that*.

---

## 12 · The five utilities

Five small functions, each doing exactly one thing. Every output below was checked against a second implementation written a different way.

```javascript
/** Capitalise the first letter, lower-case the rest. */
const capitalize = (text = '') =>
  text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

/** Hold a number inside a range. */
const clamp = (n, min, max) => {
  if (n < min) return min;
  if (n > max) return max;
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

/** Initials from a full name. */
const initials = (fullName = '') => {
  let result = '';
  for (const word of fullName.trim().split(/\s+/)) {
    if (word) result += word[0].toUpperCase();
  }
  return result;
};
```

| Call | Result |
|---|---|
| `capitalize("hYDERABAD")` | `Hyderabad` |
| `capitalize("")` | `""` — the default kept it safe |
| `clamp(150, 0, 100)` | `100` |
| `clamp(-20, 0, 100)` | `0` |
| `clamp(42, 0, 100)` | `42` |
| `formatINR(1234567.5)` | `₹12,34,567.50` |
| `formatINR()` | `₹0.00` |
| `slugify("  Spring Boot & REST! ")` | `spring-boot-rest` |
| `initials("Rudraraju Sai Nikhil Varma")` | `RSNV` |
| `initials("  ada   lovelace ")` | `AL` |

Three details worth pointing at:

**`formatINR` uses Indian grouping.** `toLocaleString('en-IN', …)` gives `12,34,567.50` — last three digits, then twos — not the `1,234,567.50` that `en-US` would produce. The locale does the work; do not write the comma logic yourself.

**Every utility has a default parameter.** `capitalize()` with no argument returns `""` instead of throwing on `undefined.charAt`. Small functions get called from places you did not anticipate; a default is cheap insurance.

**`initials` uses a loop, not `.map()`.** Tomorrow this becomes one line. Today it stays a loop, because loops are what you know — and seeing it shrink tomorrow is the clearest possible argument for array methods.

---

## 13 · Writing a function worth keeping

| Rule | Why |
|---|---|
| **One thing per function** | If you need "and" to describe it, it is two functions |
| **Name it for what it returns** | `slugify`, `clamp`, `initials` — readable before you open the body |
| **Return early** | Flat beats nested |
| **No surprises** | Same inputs, same output; don't quietly change things elsewhere |
| **Few parameters** | Three is plenty. More than four means something should be grouped |
| **Give defaults to optional inputs** | Makes the function safe to call from anywhere |

A function you can describe in one sentence is a function you can test, reuse and come back to in six months.

---

## 14 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| Function returns `undefined` | No `return` | Add one |
| Arrow returns `undefined` | `n => { n * n }` | Drop the braces, or add `return` |
| `Cannot access 'f' before initialization` | Called a `const` function above its line | Move the call below it |
| Got the function, not the answer | Forgot the `()` | `fn` vs `fn()` |
| Default ignored | Passed `null`, not `undefined` | Defaults only fire on `undefined` |
| Variable "not defined" | Tried to read inward | Scope looks outward only |
| Changed a variable, nothing happened | Shadowing | Rename one of them |
| `var` escaped a block | `var` is function-scoped | Use `let` / `const` |
| `arguments is not defined` | Used `arguments` in an arrow | Use `...rest` |
| Counters share a value | One shared variable | Make a closure per counter |

---

## 15 · Check yourself

1. What is the difference between a parameter and an argument?
2. Which of the three forms is hoisted, and what exactly gets hoisted?
3. What does `n => { n * n }` return, and why?
4. When is a default parameter used — and why does `null` not trigger one?
5. What does `...rest` collect, and where must it go?
6. What does a function with no `return` give back?
7. Why is returning early better than nesting `if / else`?
8. What does "scope looks outward" mean in practice?
9. What is the difference between shadowing a variable and changing it?
10. In `makeCounter`, why is `count` still alive after the function returned?
11. How do you make `count` private without a closure? (You cannot — that is the point.)
12. What does `make()(3)` do, step by step?

---

## 16 · Today's deliverable

- [ ] All three ways of writing a function, with the hoisting difference shown
- [ ] Arrow shorthand: implicit return, one parameter, no parameters
- [ ] Default and rest parameters
- [ ] Global, function and block scope demonstrated
- [ ] Shadowing shown without changing the outer variable
- [ ] A closure with two independent counters
- [ ] Five utility functions, each doing one thing
- [ ] No errors in the console

**Then do this:** take `clamp` and rewrite it as nested `if / else` without early returns. Then look at the two side by side. Same logic, same output — but one of them you can read at a glance. That difference is most of what people mean by "clean code", and it is a choice you make line by line, not a thing you add afterwards.

---

**Tomorrow — Day 4:** arrays and array methods. `.map()`, `.filter()` and `.reduce()` all take a function as an argument — which is exactly what you spent today learning to write.
