/* Week 3 · Day 5 — Objects, destructuring, spread, template literals.
   Open the Console: Mac Cmd+Option+J, Windows Ctrl+Shift+J or F12.

   The cart is built the IMMUTABLE way: every operation returns a NEW
   cart instead of changing the old one. That is how React and Redux
   work, and spread is what makes it possible. */

const out = (title, ...lines) => {
  console.group(`%c${title}`, 'color:#0d7d74;font-weight:bold');
  let text = '';
  for (const line of lines) { console.log(line); text += String(line) + '\n'; }
  console.groupEnd();
  const el = document.createElement('section');
  el.innerHTML = `<h3>${title}</h3><pre>${text.replace(/</g, '&lt;')}</pre>`;
  document.querySelector('#blocks').append(el);
};

const formatINR = (amount = 0) =>
  '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 });

/* ======================================================================
   1 · AN OBJECT IS NAMED VALUES
   ====================================================================== */

const user = {
  name: 'Nikhil',
  city: 'Hyderabad',
  'favourite stack': 'MERN',      // quotes needed: the key has a space
};

user.role = 'student';            // add
user.city = 'Boston';             // change
delete user['favourite stack'];   // remove

out('Objects: dot and bracket',
  `user.name              -> ${user.name}`,
  `user['city']           -> ${user['city']}      brackets take a STRING`,
  `user.missing           -> ${user.missing}     absent, not an error`,
  ``,
  `const key = 'role';`,
  `user[key]              -> ${user[(() => 'role')()]}      brackets take a VARIABLE`,
  `user.key               -> ${user.key}     dot looks for a key literally named "key"`,
  ``,
  `Use dot when you know the name as you type it.`,
  `Use brackets when the name is in a variable, or is not a plain word.`);

/* Reading deeply when something might be missing. */
const order = { id: 'OD-9', buyer: { name: 'Nikhil', address: { city: 'Hyderabad' } } };
const guest = { id: 'OD-10' };

out('Nested objects and optional chaining',
  `order.buyer.address.city   -> ${order.buyer.address.city}`,
  `guest.buyer?.address?.city -> ${guest.buyer?.address?.city}   safe: gives undefined`,
  `guest.buyer.address.city   -> TypeError: Cannot read properties of undefined`,
  ``,
  `?. stops the moment it meets null or undefined.`,
  `Pair it with ?? for a fallback:`,
  `  guest.buyer?.name ?? 'Guest' -> ${guest.buyer?.name ?? 'Guest'}`);

/* ======================================================================
   2 · LOOPING OVER AN OBJECT
   ====================================================================== */

const prices = { stand: 1899, hub: 2799, ssd: 7299 };

out('Object.keys / values / entries',
  `keys    -> ${JSON.stringify(Object.keys(prices))}`,
  `values  -> ${JSON.stringify(Object.values(prices))}`,
  `entries -> ${JSON.stringify(Object.entries(prices))}`,
  ``,
  `entries gives [key, value] pairs — so yesterday's array methods work:`,
  `total   -> ${Object.values(prices).reduce((s, n) => s + n, 0)}`,
  `dearest -> ${Object.entries(prices).sort((a, b) => b[1] - a[1])[0][0]}`);

/* ======================================================================
   3 · SHORTHAND AND COMPUTED KEYS
   ====================================================================== */

const name = 'Desk lamp', price = 1299;
const longhand  = { name: name, price: price };
const shorthand = { name, price };               // identical

const field = 'rating';
const computed = { [field]: 4.2 };               // the KEY comes from a variable

out('Shorthand and computed keys',
  `longhand  -> ${JSON.stringify(longhand)}`,
  `shorthand -> ${JSON.stringify(shorthand)}   same thing, less typing`,
  `computed  -> ${JSON.stringify(computed)}`,
  `             [field] used the variable's VALUE as the key`,
  ``,
  `Without the brackets, { field: 4.2 } would make a key literally named "field".`);

/* ======================================================================
   4 · DESTRUCTURING — pulling values out by name
   ====================================================================== */

const product = { id: 'AU-401', name: 'ANC headphones', price: 18999, rating: 4.7 };

const { name: productName, price: productPrice } = product;   // rename
const { rating, stock = 0 } = product;      // default for a missing key
const { id, ...rest } = product;            // rest collects the others

out('Object destructuring',
  `{ name: productName } -> ${productName}   renamed on the way out`,
  `{ rating }            -> ${rating}`,
  `{ stock = 0 }         -> ${stock}`,
  `            product has no stock key, so the default ran`,
  `{ id, ...rest }       -> id=${id}, rest=${JSON.stringify(rest)}`,
  ``,
  `The names must match the KEYS. Order does not matter.`);

/* Arrays destructure by POSITION, not name. */
const [first, second, , fourth = 'none'] = ['html', 'css', 'js'];
let a = 1, b = 2;
[a, b] = [b, a];                                  // swap, no temp variable

out('Array destructuring',
  `[first, second] -> ${first}, ${second}`,
  `the gap skipped index 2`,
  `[, , , fourth = 'none'] -> ${fourth}   past the end, so the default ran`,
  `swap [a, b] = [b, a] -> a=${a}, b=${b}`);

/* Destructuring in the parameter list — very common in React. */
const describe = ({ name, price, rating = '—' }) =>
  `${name} costs ${formatINR(price)} and is rated ${rating}`;

out('Destructuring a parameter',
  `describe(product) -> ${describe(product)}`,
  ``,
  `The function says exactly which keys it needs. Compare:`,
  `  (p) => \`\${p.name} costs \${p.price}\`     you must read the body to know`,
  `  ({ name, price }) => ...                  the signature tells you`);

/* ======================================================================
   5 · SPREAD — copy, merge, override
   ====================================================================== */

const base    = { name: 'Desk lamp', price: 1299, stock: 31 };
const copied  = { ...base };
const updated = { ...base, price: 1099 };          // later key wins
const merged  = { ...base, ...{ stock: 0, sale: true } };

out('Spread on objects',
  `{ ...base }                 -> ${JSON.stringify(copied)}`,
  `{ ...base, price: 1099 }    -> ${JSON.stringify(updated)}`,
  `{ ...base, ...more }        -> ${JSON.stringify(merged)}`,
  ``,
  `ORDER MATTERS. The last mention of a key wins:`,
  `{ price: 1, ...base } ->`,
  `  ${JSON.stringify({ price: 1, ...base })}   base overwrote it`,
  `{ ...base, price: 1 } ->`,
  `  ${JSON.stringify({ ...base, price: 1 })}   we overwrote base`);

/* The one real trap: spread copies ONE level deep. */
const original = { id: 1, tags: ['new'] };
const shallow  = { ...original };
shallow.tags.push('sale');                         // reaches the ORIGINAL array

out('Shallow copy — the trap',
  `original.tags -> ${JSON.stringify(original.tags)}   changed!`,
  `shallow.tags  -> ${JSON.stringify(shallow.tags)}   same array, two names`,
  ``,
  `Spread copies the TOP level. Nested objects and arrays are shared.`,
  `For a deep copy: structuredClone(obj)`,
  `deep copy independent? -> ${(() => {
      const o = { tags: ['new'] }; const d = structuredClone(o);
      d.tags.push('sale'); return o.tags.length === 1;
    })()}`);

/* ======================================================================
   6 · TEMPLATE LITERALS
   ====================================================================== */

const qty = 3;
out('Template literals',
  `Backticks allow \${...} with any expression inside:`,
  `  total        -> ${qty} × ${formatINR(1299)} = ${formatINR(qty * 1299)}`,
  `  a calculation-> ${qty > 1 ? `${qty} items` : '1 item'}   (ternaries nest fine)`,
  `  a method     -> ${'desk lamp'.toUpperCase()}`,
  ``,
  `They also span lines without \\n, which is what makes HTML readable:`,
  `  \`<tr>`,
  `     <td>\${name}</td>`,
  `   </tr>\``);

/* ======================================================================
   7 · THE SHOPPING CART
   Every function RETURNS A NEW CART. Nothing is modified in place.
   ====================================================================== */

const createCart = () => ({ items: [], coupon: null });

/** Add a product, or raise its quantity if already present. */
const addItem = (cart, product, qty = 1) => {
  const existing = cart.items.find(i => i.id === product.id);
  const items = existing
    ? cart.items.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i)
    : [...cart.items,
       { id: product.id, name: product.name, price: product.price, qty }];
  return { ...cart, items };
};

const setQty = (cart, id, qty) => ({
  ...cart,
  items: qty <= 0
    ? cart.items.filter(i => i.id !== id)
    : cart.items.map(i => i.id === id ? { ...i, qty } : i),
});

const removeItem = (cart, id) =>
  ({ ...cart, items: cart.items.filter(i => i.id !== id) });
const applyCoupon = (cart, coupon) => ({ ...cart, coupon });

/** Derived numbers. Never stored — always calculated from items. */
const COUPONS = { WELCOME10: 0.10, MERN25: 0.25 };

const totals = ({ items, coupon }) => {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count    = items.reduce((s, i) => s + i.qty, 0);
  const discount = Math.round(subtotal * (COUPONS[coupon] ?? 0));
  const taxable  = subtotal - discount;
  const gst      = Math.round(taxable * 0.18);
  const shipping = taxable === 0 || taxable >= 5000 ? 0 : 99;
  return { count, subtotal, discount, gst, shipping, total: taxable + gst + shipping };
};

/* Run a sequence, keeping every version. */
const stand = PRODUCTS.find(p => p.id === 'AC-101');
const ssd   = PRODUCTS.find(p => p.id === 'ST-601');
const lamp  = PRODUCTS.find(p => p.id === 'FU-501');

const steps = [];
let cart = createCart();
// Keep the CART ITSELF, not a copy of its numbers. That is only safe
// because every operation returns a new cart — see section 14 of the notes.
const step = (label) => steps.push({ label, cart });

step('empty cart');
cart = addItem(cart, stand);        step('add Laptop stand');
cart = addItem(cart, ssd);          step('add External SSD');
cart = addItem(cart, stand, 2);     step('add 2 more stands');
cart = addItem(cart, lamp, 4);      step('add 4 Desk lamps');
cart = setQty(cart, 'FU-501', 2);   step('set lamps to 2');
cart = removeItem(cart, 'ST-601');  step('remove the SSD');
cart = applyCoupon(cart, 'MERN25'); step('apply MERN25');

out('The cart, step by step',
  ...steps.map(({ label, cart }) => {
    const { count, total } = totals(cart);   // worked out NOW, from a stored cart
    return `${label.padEnd(20)} ${String(count).padStart(2)} items` +
           `   ${formatINR(total)}`;
  }),
  ``,
  `distinct cart objects kept: ` +
    `${new Set(steps.map(s => s.cart)).size} of ${steps.length}`,
  ``,
  `Every line reads a DIFFERENT cart that is still intact. Make addItem`,
  `mutate instead, and all eight entries become the same object — every`,
  `row would then show the final total.`);

const t = totals(cart);
out('Final totals',
  `items     ${t.count}`,
  `subtotal  ${formatINR(t.subtotal)}`,
  `discount  -${formatINR(t.discount)}   (MERN25, 25% off)`,
  `GST 18%   ${formatINR(t.gst)}`,
  `shipping  ${t.shipping === 0 ? 'FREE (over ₹5,000)' : formatINR(t.shipping)}`,
  `TOTAL     ${formatINR(t.total)}`);

/* ======================================================================
   8 · RENDER
   ====================================================================== */

document.querySelector('#cart tbody').innerHTML = cart.items
  .map(({ name, price, qty }) => `
  <tr>
    <td data-label="Item">${name}</td>
    <td data-label="Price" class="num">${formatINR(price)}</td>
    <td data-label="Qty"   class="num">${qty}</td>
    <td data-label="Line"  class="num">${formatINR(price * qty)}</td>
  </tr>`).join('');

document.querySelector('#totals').innerHTML = [
  ['Subtotal',        formatINR(t.subtotal)],
  ['Discount MERN25', '−' + formatINR(t.discount)],
  ['GST 18%',         formatINR(t.gst)],
  ['Shipping',        t.shipping === 0 ? 'FREE' : formatINR(t.shipping)],
  ['Total',           formatINR(t.total)],
].map(([label, value], i, arr) =>
  `<div${i === arr.length - 1 ? ' class="grand"' : ''}>
     <dt>${label}</dt><dd>${value}</dd>
   </div>`).join('');

/* JSON: how this cart would travel to a server. */
out('JSON — the cart on the wire',
  JSON.stringify(cart, null, 2).split('\n').slice(0, 10).join('\n') + '\n  ...',
  ``,
  `JSON.stringify(cart) turns it into a string to send.`,
  `JSON.parse(text) turns it back. Round-trip intact? -> ${
     JSON.stringify(JSON.parse(JSON.stringify(cart))) === JSON.stringify(cart)}`,
  ``,
  `JSON has no dates, no functions, no undefined — only strings, numbers,`,
  `booleans, null, arrays and objects.`);

console.log('%cDay 5 done.', 'color:#0d7d74;font-weight:bold');
