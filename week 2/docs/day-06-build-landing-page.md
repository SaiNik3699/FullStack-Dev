# Week 2, Day 6 — Build day: a responsive landing page

**Week 2 · Saturday**

| | |
|---|---|
| **Learn** | Nothing new — assemble the week |
| **Do** | Responsive landing page for a fictional startup, live on GitHub Pages |
| **Code** | `week 2/day6/` |
| **Live** | `sainik3699.github.io/FullStack-Dev/week 2/day6/` |

> A build day has no new syntax. The job is to take five days of isolated exercises and make one thing that a stranger could land on and understand. That is a different skill from learning Grid, and it is the one employers actually look at.

---

## 1 · The brief

A landing page for **Tiffinbox**, a fictional service delivering home-cooked lunches. One page, no JavaScript, working from 320px to a wide desktop, published live.

Why a fake startup rather than a real one? Because inventing the content forces every layout decision to be yours. A hero needs a headline you wrote, a pricing section needs three plans you invented, and a testimonial needs a name — and the moment you have real content, you discover which of your CSS assumptions were wrong.

Every section of the page is one of the week's lessons, used for something:

| Day | What it was | Where it ended up |
|---|---|---|
| **1** | CSS Grid | Stats bar, the three steps, pricing, reviews, footer |
| **2** | Media queries, mobile-first | Two breakpoints, nothing else |
| **3** | Variables, transitions, hover | The token block; every hover and focus state |
| **4** | Git | The commit history |
| **5** | GitHub Pages | The live URL |

---

## 2 · Plan the page before you open the editor

Write the sections down first, in order, as plain words:

```
header      brand · nav · one button
hero        headline · subcopy · two CTAs · a visual
stats       four numbers, for credibility
how         three steps
plans       three prices, one highlighted
reviews     three quotes
faq         five questions
closing     one more CTA
footer      links · the honesty note
```

Nine blocks. Now you know how many Grids you need and roughly where the page gets wide. Thirty seconds of this saves an hour of restructuring HTML later.

---

## 3 · The token block

Every colour, radius, shadow and timing is declared once at the top:

```css
:root {
  --brand:  #b4451f;
  --ink:    #22160f;
  --body:   #4e3b31;
  --muted:  #6b564a;
  --line:   #e6ddd6;
  --paper:  #fffdfb;
  --card:   #ffffff;
  --sand:   #f7f1ea;

  --radius: 12px;
  --step:   clamp(1rem, 0.8rem + 1vw, 1.5rem);
  --ease:   180ms cubic-bezier(.2, .6, .3, 1);
}
```

Then dark mode is a **second copy of the same names**, and nothing else in the stylesheet changes:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --brand: #ff9a6c;
    --ink:   #f6ece6;
    --paper: #16100c;
    /* …same names, different values */
  }
}
```

That is the whole payoff from Day 3. Over five hundred lines of CSS, and supporting dark mode costs about twenty.

**Name tokens for their job, not their colour.** `--brand` can become green next week. `--terracotta` cannot.

---

## 4 · Mobile-first, meant literally

Mobile-first does not mean "check it on a phone afterwards". It means the CSS outside any media query **is** the phone layout, and every media query only ever *adds*:

```css
.steps  { display: grid; gap: var(--step); }   /* phone: one column */
.nav    { display: none; }                     /* phone: links hidden */

@media (min-width: 36rem) {
  .steps { grid-template-columns: repeat(2, 1fr); }
  .nav   { display: flex; }
}

@media (min-width: 52rem) {
  .steps { grid-template-columns: repeat(3, 1fr); }
}
```

Notice there is no `max-width` anywhere and nothing is ever un-set. Each query is a small addition to what came before. Write it the other way round — desktop first, then `max-width` queries undoing things — and you spend the rest of the project fighting your own overrides.

Only **two** breakpoints for the whole page:

| Breakpoint | Why there |
|---|---|
| `36rem` (576px) | Two cards fit side by side; the nav links fit |
| `52rem` (832px) | Three cards fit; the hero can go side by side |

Breakpoints belong where **the content** stops looking right — not at iPhone or iPad widths. Resize the window slowly and add one where it breaks.

---

## 5 · Fluid sizing, so you need fewer breakpoints

Two functions do most of the responsive work without any media query at all.

```css
.wrap { width: min(72rem, 100% - 2.5rem); margin-inline: auto; }
```

`min()` takes whichever is smaller: a 72rem cap on big screens, or the full width minus a gutter on small ones. Measured on the live page:

| Viewport | `.wrap` width | Which arm won |
|---|---|---|
| 1440px | 1152px | the `72rem` cap |
| 1024px | 984px | `100% − 2.5rem` |
| 320px | 280px | `100% − 2.5rem` |

One line replaces a max-width, a padding and two media queries.

```css
h1      { font-size: clamp(2rem, 7vw, 3.4rem); }
--step:   clamp(1rem, 0.8rem + 1vw, 1.5rem);
```

`clamp(min, preferred, max)` scales with the viewport but never past either end. At a 1024px viewport the `h1` measures **54.4px** — the `3.4rem` ceiling, because `7vw` would have been 71.68px. `--step` is used for every section's padding and every Grid gap, so the page's whole rhythm breathes with the screen from one declaration.

---

## 6 · Motion that is felt, not watched

```css
.btn {
  transition: background var(--ease), border-color var(--ease),
              transform var(--ease), box-shadow var(--ease);
}
.btn:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
.btn:active { transform: translateY(0); }
```

Three rules worth keeping:

1. **Name the properties.** `transition: all` animates things you did not intend and costs more.
2. **Keep it under ~200ms.** This page uses 180ms. Anything slower feels like lag rather than response.
3. **Never animate `width`, `height`, `top` or `left`.** `transform` and `opacity` are the cheap ones; the others force the browser to redo layout on every frame.

And respect the operating-system setting — some people get motion sickness from this:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
```

---

## 7 · The sticky header and the anchor it hides

A sticky header is four lines:

```css
.site-header { position: sticky; top: 0; z-index: 50;
               background: color-mix(in srgb, var(--paper) 88%, transparent);
               backdrop-filter: blur(10px); }
```

But it creates a bug that is easy to ship: click a nav link, the page jumps to that section, and **the header covers the heading you jumped to**.

The fix:

```css
:target { scroll-margin-top: 4.5rem; }
```

`scroll-margin-top` tells the browser to stop short of the element. Measured on the live page after clicking through to `#plans`: the header is **57.1px** tall, the section stops at **72.1px** from the top, so the heading clears it with room to spare.

Two things I only learned by checking: the section's `scroll-margin-top` reads as `0px` until the fragment actually points at it — `:target` matches nothing otherwise — and if you measure immediately after the jump you get the *pre-scroll* position, because `scroll-behavior: smooth` is still animating. Wait for the scroll to stop before believing a number.

---

## 8 · Colour, and knowing rather than hoping

Contrast is a calculation, not an opinion. The rule:

| Text | Minimum ratio |
|---|---|
| Normal | **4.5 : 1** |
| Large (24px+, or 18.7px+ bold) | **3 : 1** |

The whole page was measured, every element that holds text, in both themes:

| Theme | Elements checked | Failures | Worst |
|---|---|---|---|
| Light | 110 | 0 | 5.43 : 1 |
| Dark | 110 | 0 | 7.14 : 1 |

White on the brand terracotta `#b4451f` is **5.51 : 1** — fine. But the same brand colour in dark mode is a *light* peach, so solid buttons flip to dark text:

```css
@media (prefers-color-scheme: dark) {
  .btn   { color: var(--deep); }     /* dark text on a light button */
  .badge { color: var(--deep); }
}
```

Inverting a palette does not invert the text sitting on your accent colour. Check both themes.

---

## 9 · Accessibility: the parts that take five minutes

None of this is advanced, and all of it was in place before publishing:

- **A skip link** so keyboard users can jump past the nav.
- **`:focus-visible`** with a real outline — never `outline: none` with nothing to replace it.
- **One `<h1>`**, and no skipped heading levels (14 headings, zero skips).
- **Landmarks**: `<header>`, `<main>`, `<nav aria-label="Main">`, `<footer>`.
- **`aria-hidden="true"`** on decorative SVGs, so a screen reader does not announce the logo twice.
- **`<details>`/`<summary>`** for the FAQ — it opens and closes with no JavaScript, and is keyboard-operable for free.
- **`lang="en"`** and a `<meta name="description">`.

---

## 10 · Say that it is not real

The footer states it plainly:

> **Tiffinbox is not a real company.** This page is a fictional landing page built … as the week 2 build-day exercise.

A convincing landing page for a company that does not exist can mislead someone who finds it. One sentence in the footer costs nothing and removes the problem. Do this on every portfolio piece that invents a brand.

---

## 11 · Shipping it

```bash
git add "week 2/day6"
git commit -m "Add week 2 day 6: responsive landing page"
git push origin main
```

GitHub Pages rebuilds on push — this one was live about **40 seconds** later. Two things to watch:

- **Paths are case-sensitive on Pages**, and they are not on macOS. `Style.css` works locally and 404s live.
- **Spaces in folder names become `%20`** in the URL. `week 2/day6/` becomes `week%202/day6/`. It works, but it is a good argument for naming folders `week-2` next time.

---

## 12 · Check it, do not hope

The part most people skip. What was actually measured before calling it done:

| Check | Result |
|---|---|
| Overflow at 320 / 576 / 832 / 1440 | 0 overflowing elements at every width |
| Contrast, both themes | 220 measurements, 0 failures |
| Links | all 15 resolve; every asset exists |
| Stylesheet parsed | 102 rules, 10 media queries, none dropped |
| Live URLs | 12 checked, all HTTP 200 |

That last one matters more than it sounds. A stylesheet with one syntax error still loads — the browser silently discards the bad rule and keeps going. Counting the rules that survived is how you find out.

**320px is the width that finds your bugs.** Not 375. If it survives 320 it survives everything.

---

## 13 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| Sideways scrolling on a phone | Something is wider than the screen | Find it: compare each element's `right` to `clientWidth` |
| The heading is under the header | Sticky header covers the anchor | `scroll-margin-top` |
| Dark mode text is invisible | Palette inverted, text colour did not | Set text colours inside the dark block too |
| Hover does nothing on a phone | Phones have no hover | Make hover an enhancement, never the only way |
| Half the stylesheet stopped working | One syntax error above it | Count the parsed rules |
| The page 404s on Pages but works locally | Filename case | Match it exactly |
| Breakpoints feel arbitrary | Chosen from device widths | Choose where the content breaks |
| Fighting your own overrides | Desktop-first with `max-width` | Mobile-first, only ever add |
| Animation feels sluggish | Animating layout properties | `transform` and `opacity` only |
| Keyboard users get lost | `outline: none` | `:focus-visible` with a visible ring |

---

## 14 · Check yourself

1. What does "mobile-first" mean about the CSS *outside* a media query?
2. Why choose a breakpoint from the content rather than from device widths?
3. What does `min(72rem, 100% - 2.5rem)` replace?
4. What are the three arguments to `clamp()`, and which one wins at 1440px here?
5. Why is dark mode cheap once you have a token block?
6. Why must a solid brand button change its text colour in dark mode?
7. What breaks when a sticky header meets an anchor link, and what fixes it?
8. Which CSS properties are cheap to animate, and which are not?
9. What are the two contrast ratios you need, and when does the lower one apply?
10. Why does a stylesheet with a syntax error still "work"?
11. Why test at 320px rather than 375px?
12. Why should a fictional brand say so on the page?

---

## 15 · Today's deliverable

- [ ] A landing page of at least seven distinct sections
- [ ] Grid used for every repeating group of cards
- [ ] Mobile-first CSS with **no** `max-width` media queries
- [ ] At most three breakpoints, each justified by the content
- [ ] All colour, spacing and timing from custom properties
- [ ] Dark mode via a second token block
- [ ] Transitions on hover **and** focus, under 200ms
- [ ] `prefers-reduced-motion` respected
- [ ] Skip link, visible focus ring, one `<h1>`, landmarks
- [ ] Contrast checked in both themes
- [ ] No horizontal scroll at 320px
- [ ] Pushed, live, and the live URL opened and checked

**Then do this:** open the live page on an actual phone, not a resized browser window. You will find something — a tap target too small, a line that wraps badly, a shadow that vanishes on a cheap screen. The simulator is a good approximation and the real thing is the truth.

---

**Tomorrow — Day 7:** revision. Then week 3 leaves CSS behind and starts on JavaScript.
