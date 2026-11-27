/* Week 3 · Day 1 — Variables, data types, operators.
   Ten exercises. Open the Console (Mac: Cmd+Option+J, Windows: Ctrl+Shift+J or F12)
   and read it as well as the page. console.log is where you will live
   for the next ten weeks.

   NOT today: conditions and loops (Tuesday), functions (Wednesday),
   array methods (Thursday), objects (Friday). The `show` helper below is a
   Wednesday preview — it only exists so results appear on the page too. */

const show = (n, title, ...lines) => {
  console.group(`%c${n}. ${title}`, 'color:#0d7d74;font-weight:bold');
  lines.forEach(l => console.log(l));
  console.groupEnd();
  const el = document.createElement('section');
  el.innerHTML = `<h2><span>${n}</span>${title}</h2><pre>${
    lines.map(String).join('\n').replace(/</g, '&lt;')}</pre>`;
  document.querySelector('main').append(el);
};

/* ---------------------------------------------------------------------- 1 */
let score = 10;          // let  — can be reassigned
score = 20;
const NAME = 'Nikhil';   // const — cannot be REASSIGNED
// NAME = 'other';       // TypeError: Assignment to constant variable

show(1, 'let vs const',
  `let score   -> ${score}   (reassigned from 10)`,
  `const NAME  -> ${NAME}`,
  `Rule: use const by default. Switch to let only when you must reassign.`,
  `Never use var — it ignores block scope and is a source of real bugs.`);

/* ---------------------------------------------------------------------- 2 */
// const protects the BINDING, not the value inside it.
const settings = { theme: 'dark' };
settings.theme = 'light';        // allowed — the object is mutated
// settings = {};                // NOT allowed — the binding is reassigned

show(2, 'const is not "immutable"',
  `settings.theme changed to -> ${settings.theme}`,
  `const stops you POINTING the name somewhere else.`,
  `It does not freeze what the name points AT.`);

/* ---------------------------------------------------------------------- 3 */
show(3, 'The seven primitive types',
  `typeof 42                -> ${typeof 42}`,
  `typeof 'text'            -> ${typeof 'text'}`,
  `typeof true              -> ${typeof true}`,
  `typeof undefined         -> ${typeof undefined}`,
  `typeof 9007199254740993n -> ${typeof 9007199254740993n}`,
  `typeof Symbol('id')      -> ${typeof Symbol('id')}`,
  `typeof null              -> ${typeof null}   <-- WRONG, and famously so`,
  ``,
  `null is a primitive, but typeof reports "object". It is a bug from 1995`,
  `that can never be fixed without breaking the web. Test with === null.`);

/* ---------------------------------------------------------------------- 4 */
show(4, 'Numbers are all the same type',
  `typeof 7      -> ${typeof 7}`,
  `typeof 7.5    -> ${typeof 7.5}      no separate int and float`,
  `0.1 + 0.2     -> ${0.1 + 0.2}`,
  `0.1+0.2===0.3 -> ${0.1 + 0.2 === 0.3}   <-- false, in every language`,
  `10 / 0        -> ${10 / 0}`,
  `'abc' * 2     -> ${'abc' * 2}       Not a Number`,
  `typeof NaN    -> ${typeof NaN}      ...which IS a number. Yes, really.`,
  `NaN === NaN   -> ${NaN === NaN}     the only value not equal to itself`,
  `Number.isNaN('abc' * 2) -> ${Number.isNaN('abc' * 2)}   <-- how to test`);

/* ---------------------------------------------------------------------- 5 */
const first = 'Rudraraju';
const last  = 'Sai Nikhil Varma';

show(5, 'Strings and template literals',
  `concatenation : ${'"' + first + ' ' + last + '"'}`,
  `template      : \`${first} ${last}\`   <-- backticks, and \${}`,
  `length        -> ${(first + last).length}`,
  `first[0]      -> ${first[0]}`,
  `toUpperCase() -> ${first.toUpperCase()}`,
  `first is now  -> ${first}   <-- unchanged: strings are IMMUTABLE`,
  `A string method always returns a NEW string. It never edits the old one.`);

/* ---------------------------------------------------------------------- 6 */
show(6, 'Truthy and falsy',
  `There are exactly EIGHT falsy values. Everything else is truthy:`,
  `  false, 0, -0, 0n, "" (empty string), null, undefined, NaN`,
  ``,
  `Boolean('')      -> ${Boolean('')}`,
  `Boolean('0')     -> ${Boolean('0')}    <-- a non-empty string, so true`,
  `Boolean([])      -> ${Boolean([])}    <-- an empty array is TRUTHY`,
  `Boolean({})      -> ${Boolean({})}    <-- so is an empty object`,
  `Boolean(' ')     -> ${Boolean(' ')}    <-- a space is not empty`);

/* ---------------------------------------------------------------------- 7 */
let notAssigned;
const deliberatelyEmpty = null;

show(7, 'null vs undefined',
  `let notAssigned;        -> ${notAssigned}   JavaScript set this`,
  `const x = null;         -> ${deliberatelyEmpty}        YOU set this`,
  ``,
  `undefined = "nobody has given this a value"`,
  `null      = "this is deliberately empty"`,
  ``,
  `null == undefined  -> ${null == undefined}   loose: treats them as equal`,
  `null === undefined -> ${null === undefined}  strict: different types`);

/* ---------------------------------------------------------------------- 8 */
show(8, 'Arithmetic operators',
  `7 + 2   -> ${7 + 2}`,
  `7 - 2   -> ${7 - 2}`,
  `7 * 2   -> ${7 * 2}`,
  `7 / 2   -> ${7 / 2}     always a float, never integer division`,
  `7 % 2   -> ${7 % 2}       remainder — the even/odd test`,
  `7 ** 2  -> ${7 ** 2}      exponent`,
  ``,
  `2 + 3 * 4   -> ${2 + 3 * 4}    * binds tighter than +`,
  `(2 + 3) * 4 -> ${(2 + 3) * 4}    brackets win`);

/* ---------------------------------------------------------------------- 9 */
show(9, '== vs === — the one that matters',
  `1 == '1'     -> ${1 == '1'}    loose: converts the types first`,
  `1 === '1'    -> ${1 === '1'}   strict: different types, done`,
  `0 == false   -> ${0 == false}`,
  `0 === false  -> ${0 === false}`,
  `'' == 0      -> ${'' == 0}`,
  `null == 0    -> ${null == 0}   ...but null == undefined is true. No rule.`,
  ``,
  `ALWAYS USE ===. The loose rules are a table nobody memorises,`,
  `and every bug it causes is silent.`);

/* --------------------------------------------------------------------- 10 */
show(10, 'Coercion, and logical operators',
  `'5' + 3   -> ${'5' + 3}    + with a string means CONCATENATE`,
  `'5' - 3   -> ${'5' - 3}      - has no string meaning, so it converts`,
  `'5' * '2' -> ${'5' * '2'}     both converted`,
  `true + 1  -> ${true + 1}      true becomes 1`,
  ``,
  `This is why a form input needs Number(value) before you do maths:`,
  `Number('5') + 3 -> ${Number('5') + 3}`,
  ``,
  `0 || 'fallback'  -> ${0 || 'fallback'}   || uses the fallback for ANY falsy`,
  `0 ?? 'fallback'  -> ${0 ?? 'fallback'}           ?? only for null/undefined`,
  `null ?? 'fallback' -> ${null ?? 'fallback'}`,
  `?? is what you want when 0 or "" are legitimate values.`);

console.log('%cAll 10 done. Change a value, save, reload.',
            'color:#0d7d74;font-weight:bold');
