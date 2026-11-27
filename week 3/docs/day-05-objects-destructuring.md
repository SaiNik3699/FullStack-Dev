# Week 3, Day 5 — Objects, destructuring, spread

**Week 3 · Friday**

| | |
|---|---|
| **Learn** | Objects, destructuring, spread, template literals |
| **Do** | Shopping cart as objects |
| **Code** | `week 3/day5/` |

> An array holds things **in order**. An object holds them **by name**. Almost everything you will touch from here — an API response, a React component's props, a MongoDB document — arrives as an object, so today is about reading them, pulling them apart, and copying them without breaking anything.

---

## 1 · An object is named values

```javascript
const user = {
  name: 'Nikhil',
  city: 'Hyderabad',
  'favourite stack': 'MERN',   // quotes needed: the key has a space
};

user.role = 'student';         // add
user.city = 'Boston';          // change
delete user['favourite stack'];// remove
```

Keys are strings (or symbols). Values can be anything — numbers, strings, arrays, functions, other objects.

A detail that catches people in interviews:

```javascript
typeof {};     // "object"
typeof null;   // "object"   <- a genuine bug in the language, kept for compatibility
```

---

## 2 · Dot or brackets?

```javascript
user.name;        // dot: you know the name as you type it
user['name'];     // brackets: the same thing

const key = 'role';
user[key];        // 'student'  -- brackets take a VARIABLE
user.key;         // undefined  -- dot looks for a key literally called "key"
```

> **Dot when you know the name. Brackets when the name is in a variable, or is not a plain word.**

Reading a key that does not exist gives `undefined` — not an error. That is convenient until it isn't; see the next section.

---

## 3 · When things might be missing

```javascript
const order = { id: 'OD-9', buyer: { name: 'Nikhil' } };
const guest = { id: 'OD-10' };

order.buyer.name;      // 'Nikhil'
guest.buyer.name;      // TypeError: Cannot read properties of undefined
guest.buyer?.name;     // undefined -- safe
guest.buyer?.name ?? 'Guest';   // 'Guest'
```

`?.` stops the moment it meets `null` or `undefined` and gives `undefined` instead of throwing. It also works for calls and indexes:

```javascript
obj.maybeFn?.();     // only calls if it exists
obj.maybeList?.[0];  // only indexes if it exists
```

Pair it with `??`, not `||`:

| Written | Falls back on |
|---|---|
| `a ?? b` | only `null` and `undefined` |
| `a \|\| b` | those **plus** `0`, `''`, `false`, `NaN` |

A price of `0` or an empty note is real data. `??` keeps it; `||` throws it away.

---

## 4 · Looping over an object

```javascript
const prices = { stand: 1899, hub: 2799, ssd: 7299 };

Object.keys(prices);     // ['stand', 'hub', 'ssd']
Object.values(prices);   // [1899, 2799, 7299]
Object.entries(prices);  // [['stand',1899], ['hub',2799], ['ssd',7299]]
```

`entries` is the useful one, because it turns an object into an array — and then **yesterday's methods all work**:

```javascript
Object.values(prices).reduce((s, n) => s + n, 0);          // 11997
Object.entries(prices).sort((a, b) => b[1] - a[1])[0][0];  // 'ssd'
```

On key order: integer-like keys come first in ascending order, then the rest in the order you added them. `Object.keys({ b:1, 2:1, a:1, 1:1 })` gives `['1','2','b','a']`. Do not rely on it for anything that matters.

---

## 5 · Shorthand and computed keys

```javascript
const name = 'Desk lamp', price = 1299;

const longhand  = { name: name, price: price };
const shorthand = { name, price };             // identical
```

When the variable is already called what you want the key to be called, write it once. You will see this constantly.

```javascript
const field = 'rating';
{ [field]: 4.2 }   // { rating: 4.2 }  -- the variable's VALUE became the key
{  field:  4.2 }   // { field:  4.2 }  -- a key literally named "field"
```

Square brackets in a key position mean "work this out first".

---

## 6 · Objects compare by reference

```javascript
const x = { a: 1 };
const y = { a: 1 };
const z = x;

x === y;   // false  -- identical contents, different objects
x === z;   // true   -- the same object, two names
```

`===` on objects asks "is this the *same* object?", not "do these look alike?". This is the same idea as yesterday's copy-vs-alias, and it is why the shallow-copy trap in section 11 bites.

---

## 7 · Destructuring an object

Pulling values out by name, in one line:

```javascript
const product = { id: 'AU-401', name: 'ANC headphones', price: 18999, rating: 4.7 };

const { name, price } = product;               // by key name
const { name: productName } = product;         // renamed
const { stock = 0 } = product;                 // default for a missing key
const { id, ...rest } = product;               // rest collects the others
```

**Names must match the keys. Order does not matter** — unlike arrays.

Two rules worth memorising:

```javascript
const { v = 'D' } = { v: undefined };  // 'D'  -- default fires
const { v = 'D' } = { v: null };       // null -- it does NOT
const { a } = undefined;               // TypeError
```

Defaults fire only on `undefined` — exactly the same rule as function parameters. And destructuring `null` or `undefined` throws, so guard it: `const { a } = maybe ?? {}`.

---

## 8 · Destructuring an array

Arrays destructure by **position**:

```javascript
const [first, second, , fourth = 'none'] = ['html', 'css', 'js'];
// first='html', second='css', index 2 skipped, fourth='none'

let a = 1, b = 2;
[a, b] = [b, a];      // swap, no temporary variable
```

The gap (`, ,`) skips a position. The default fires because there is no index 3.

---

## 9 · Destructuring in the parameter list

This is where it earns its keep, and it is everywhere in React:

```javascript
// You must read the body to learn what it needs:
const describe = (p) => `${p.name} costs ${p.price}`;

// The signature tells you:
const describe = ({ name, price, rating = '—' }) =>
  `${name} costs ${formatINR(price)} and is rated ${rating}`;
```

The second version documents its own inputs and supplies a default in the same breath.

---

## 10 · Spread — copy, merge, override

```javascript
const base = { name: 'Desk lamp', price: 1299, stock: 31 };

{ ...base }                    // a copy
{ ...base, price: 1099 }       // a copy with one key changed
{ ...base, ...other }          // merged
```

> **Order matters. The last mention of a key wins.**

```javascript
{ price: 1, ...base }   // { price: 1299, … }  -- base overwrote us
{ ...base, price: 1 }   // { price: 1,    … }  -- we overwrote base
```

Spread the thing you are starting from **first**, then your changes. Getting this backwards is a quiet bug: nothing errors, your change just vanishes.

Compare with `Object.assign`:

```javascript
Object.assign(target, source);   // MUTATES target, returns it
{ ...target, ...source };        // makes a new object
```

Prefer spread. It is shorter and it does not change anything behind your back.

---

## 11 · Spread copies one level only

The one real trap on this page.

```javascript
const original = { id: 1, tags: ['new'] };
const shallow  = { ...original };

shallow.tags.push('sale');
original.tags;   // ['new', 'sale']  <- changed!
```

The top level was copied. `tags` was **not** — both objects point at the same array. For a genuinely independent copy:

```javascript
const deep = structuredClone(original);
```

`structuredClone` handles nesting, and keeps `Date` objects as real dates. It cannot clone functions — it throws.

`Object.freeze` is worth knowing and is also shallow:

```javascript
const frozen = Object.freeze({ id: 1, tags: ['a'] });
frozen.id = 2;          // refused -- silently, unless in strict mode
frozen.tags.push('b');  // allowed! the nested array is not frozen
```

In a plain `<script>` that assignment fails quietly. In strict mode or a module it throws `TypeError`. Either way the value does not change — which is the part that matters.

---

## 12 · Template literals

Backticks, `${...}`, and any expression inside:

```javascript
`${qty} × ${formatINR(price)} = ${formatINR(qty * price)}`
`${qty > 1 ? `${qty} items` : '1 item'}`     // ternaries nest fine
`${'desk lamp'.toUpperCase()}`               // methods work
```

They also span lines without `\n`, which is what makes generated HTML readable:

```javascript
cart.items.map(({ name, price, qty }) => `
  <tr>
    <td>${name}</td>
    <td>${formatINR(price * qty)}</td>
  </tr>`).join('');
```

Note the destructured parameter and the `.join('')` — yesterday and today in one expression.

---

## 13 · The shopping cart

The cart is deliberately built so that **every operation returns a new cart**:

```javascript
const createCart = () => ({ items: [], coupon: null });

const addItem = (cart, product, qty = 1) => {
  const existing = cart.items.find(i => i.id === product.id);
  const items = existing
    ? cart.items.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i)
    : [...cart.items,
       { id: product.id, name: product.name, price: product.price, qty }];
  return { ...cart, items };
};
```

Nothing is modified in place. `addItem` reads the old cart and builds a new one — new item objects where something changed, the **same** item objects where nothing did.

**Totals are never stored.** They are calculated from `items` every time:

```javascript
const totals = ({ items, coupon }) => {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = Math.round(subtotal * (COUPONS[coupon] ?? 0));
  const taxable  = subtotal - discount;
  const gst      = Math.round(taxable * 0.18);
  const shipping = taxable === 0 || taxable >= 5000 ? 0 : 99;
  return { subtotal, discount, gst, shipping, total: taxable + gst + shipping };
};
```

If you *stored* a subtotal, every change would have to remember to update it, and one forgotten update means a cart that disagrees with itself. Derive what you can derive.

Eight operations, each producing a new cart:

| Step | Items | Total |
|---|---|---|
| empty cart | 0 | ₹0 |
| add Laptop stand | 1 | ₹2,340 |
| add External SSD | 2 | ₹10,854 |
| add 2 more stands | 4 | ₹15,335 |
| add 4 Desk lamps | 8 | ₹21,467 |
| set lamps to 2 | 6 | ₹18,401 |
| remove the SSD | 5 | ₹9,788 |
| apply MERN25 | 5 | **₹7,341** |

Final bill:

| | |
|---|---|
| Laptop stand × 3 | ₹5,697 |
| Desk lamp × 2 | ₹2,598 |
| **Subtotal** | **₹8,295** |
| Discount (MERN25, 25%) | −₹2,074 |
| GST 18% | ₹1,120 |
| Shipping (free over ₹5,000) | FREE |
| **Total** | **₹7,341** |

### Why bother being immutable?

1. **A history is possible.** Every step above is still a separate object. Undo is free.
2. **Nothing changes behind your back.** If you hold a cart, it stays as it was.
3. **Change is cheap to detect.** `oldCart !== newCart` is one comparison — no deep inspection. React uses exactly this to decide what to redraw.

The cost is a little more typing. The benefit is that a whole category of bug stops existing.

---

## 14 · JSON — the object on the wire

```javascript
JSON.stringify(cart);   // object -> string, to send
JSON.parse(text);       // string -> object, on arrival
JSON.stringify(cart, null, 2);   // pretty-printed, 2-space indent
```

This is how the cart would reach an Express server, and how MongoDB would hand it back.

**JSON is smaller than JavaScript.** It has only strings, numbers, booleans, `null`, arrays and objects. So:

| In JavaScript | After a JSON round-trip |
|---|---|
| `new Date()` | a **string** — no longer a Date |
| a function | **gone** |
| `undefined` | **gone** (dropped from objects) |
| `null` | `null` — survives |

`structuredClone` keeps dates as dates; `JSON.parse(JSON.stringify(x))` does not. Use the first for copying, the second for sending.

---

## 15 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| `Cannot read properties of undefined` | Went two levels into something missing | `a?.b` |
| A real `0` vanished | `\|\|` treats `0` as falsy | `??` |
| `user.key` is `undefined` | Dot with a variable name | `user[key]` |
| Your override did nothing | Spread came last | Spread first, changes after |
| Changed a copy, original changed too | Spread is shallow | `structuredClone` |
| Two identical objects aren't `===` | Objects compare by reference | Compare the fields you care about |
| `TypeError` destructuring | Destructured `null`/`undefined` | `const { a } = x ?? {}` |
| A default did not fire | The value was `null`, not `undefined` | Defaults only fire on `undefined` |
| `{ field: v }` made the wrong key | Forgot the brackets | `{ [field]: v }` |
| The date came back as a string | JSON has no Date type | Re-create it: `new Date(str)` |
| Totals disagree with the items | Stored instead of derived | Calculate every time |
| `Object.assign` changed my object | It mutates its target | Use spread |

---

## 16 · Check yourself

1. When must you use brackets instead of a dot?
2. What does `typeof null` give, and why is that wrong?
3. What exactly does `?.` do when it meets `undefined`?
4. When is `??` right and `||` wrong?
5. What does `Object.entries` give you, and why is that useful after yesterday?
6. Why does `{ a: 1 } === { a: 1 }` give `false`?
7. In destructuring, when does a default value fire?
8. What is the difference between destructuring an object and an array?
9. In `{ ...base, price: 1 }`, which wins — and what if you swap them?
10. What does spread *not* copy?
11. Why does the cart recalculate totals instead of storing them?
12. Name two things that do not survive `JSON.stringify`.

---

## 17 · Today's deliverable

- [ ] An object read with both dot and bracket notation
- [ ] `?.` and `??` used together on something that might be missing
- [ ] `Object.entries` combined with an array method
- [ ] Shorthand properties and one computed key
- [ ] Destructuring: renamed, defaulted, and with `...rest`
- [ ] A function that destructures its parameter
- [ ] Spread used to copy, to override, and to merge
- [ ] The shallow-copy trap demonstrated
- [ ] A cart where every operation returns a new object
- [ ] Totals derived, never stored
- [ ] No errors in the console

**Then do this:** the history block keeps the cart object from each step and works the totals out afterwards, and it prints `distinct cart objects kept: 8 of 8`. Now rewrite `addItem` to mutate instead:

```javascript
const addItem = (cart, product, qty = 1) => {
  const existing = cart.items.find(i => i.id === product.id);
  if (existing) existing.qty += qty;
  else cart.items.push({ id: product.id, name: product.name,
                         price: product.price, qty });
  return cart;                      // the SAME cart, changed
};
```

Reload. The count becomes `1 of 8`, and all eight rows show the final ₹7,341 — because there was only ever one cart. That broken output explains immutability better than any paragraph can.

One warning about why this matters: had the history stored the *numbers* rather than the cart, it would have looked perfectly correct even while mutating, and you would have concluded none of this mattered. Mutation bugs hide exactly like that.

---

**Tomorrow — Day 6:** build day. Sunday is revision. You now have every piece of plain JavaScript you need: values, decisions, loops, functions, arrays and objects. Next week it meets the browser.
