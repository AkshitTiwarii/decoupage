[![npm](https://img.shields.io/npm/v/decoupage?style=flat-square)](https://www.npmjs.com/package/decoupage) [![Weekly downloads](https://img.shields.io/npm/dw/decoupage?style=flat-square)](https://www.npmjs.com/package/decoupage) [![Bundle size](https://img.shields.io/bundlephobia/minzip/decoupage?style=flat-square)](https://bundlephobia.com/package/decoupage) [![Direct dependencies](https://img.shields.io/badge/dependencies-0-238636?style=flat-square)](https://www.npmjs.com/package/decoupage?activeTab=dependencies) [![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](https://github.com/AkshitTiwarii/decoupage/blob/main/LICENSE) [![GitHub stars](https://img.shields.io/github/stars/AkshitTiwarii/decoupage?style=flat-square)](https://github.com/AkshitTiwarii/decoupage/stargazers)

# Decoupage

Add paper notes, tape and stamps to a page with custom elements.

**[Try the live playground](https://decoupage.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

```sh
npm install decoupage
```

```js
import 'decoupage';
document.body.insertAdjacentHTML('beforeend', '<dc-note color="lemon">Call Sam</dc-note>');
```

<p align="center">
  <img src="https://raw.githubusercontent.com/AkshitTiwarii/decoupage/main/.github/assets/banner.svg" alt="Decoupage. Paper pieces for the web." width="100%">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/decoupage"><b>npm</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/AkshitTiwarii/decoupage/issues"><b>Issues</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/sponsors/AkshitTiwarii"><b>Sponsor</b></a>
</p>

Paper pieces for the web.

Decoupage is the craft of pasting paper cut-outs onto a surface. This library does the same for a web page. It gives you tape, sticky notes, instant photos, stamps, tickets and more, and you paste them onto the interface you already have.

- **31 elements and 305 ready-made pieces.** Every piece is one tag you can copy.
- **No framework and no dependencies.** The pieces are custom elements, so they work in plain HTML, React, Vue, Svelte and Astro.
- **Edges that are drawn, not downloaded.** Torn, deckled and perforated edges are generated from a seed, so the same seed always draws the same paper.
- **Pieces you can pick up.** Add `loose` and people can drag a piece, throw it and watch it settle.
- **37 kB gzipped** for the whole library.

## Install

```sh
npm install decoupage
```

Import it once, anywhere in your app. The import registers every tag.

```js
import 'decoupage';
```

Or use it straight from a CDN with no build step:

```html
<script type="module">
  import 'https://cdn.jsdelivr.net/npm/decoupage/+esm';
</script>
```

## Use it

```html
<dc-photo frame="polaroid" caption="Lisbon, day two" tilt="3" loose>
  <img src="lisbon.jpg" alt="Rooftops at sunset">
  <dc-tape at="top" kind="washi" pattern="stripes" color="mint"></dc-tape>
</dc-photo>

<dc-note color="lemon" tilt="auto">
  Call the printer before noon.
  <dc-pin at="top" color="red"></dc-pin>
</dc-note>

<dc-ticket kind="admit" number="0042" tearable>
  Admit one
  <span slot="stub">Keep this</span>
</dc-ticket>
```

A piece placed inside another piece with the `at` attribute sticks to that edge or corner. That is how tape, pins, clips and seals hold things down.

## What is in the box

| Group | Ready-made pieces | Elements |
| --- | --- | --- |
| Paper | 33 | `<dc-paper>` |
| Notes and cards | 20 | `<dc-note>`, `<dc-pad>`, `<dc-card>` |
| Tape and trim | 44 | `<dc-tape>`, `<dc-flag>`, `<dc-tab>`, `<dc-ribbon>`, `<dc-divider>` |
| Photos and frames | 33 | `<dc-photo>`, `<dc-corners>`, `<dc-frame>` |
| Pins and clips | 22 | `<dc-pin>`, `<dc-clip>`, `<dc-fastener>`, `<dc-seal>` |
| Stickers | 36 | `<dc-sticker>` |
| Labels and tags | 19 | `<dc-label>`, `<dc-tag>`, `<dc-swatch>`, `<dc-date>` |
| Post and ink | 30 | `<dc-stamp>`, `<dc-ink>`, `<dc-envelope>` |
| Tickets | 9 | `<dc-ticket>` |
| Buttons | 13 | `<dc-button>` |
| Boards | 27 | `<dc-board>`, `<dc-string>` |
| Party | 10 | `<dc-bunting>`, `<dc-confetti>` |
| Marks | 9 | `<dc-mark>` |

All 305 pieces are also available as data, each with its name, group and markup, from `decoupage/meta`.

## Attributes every piece understands

| Attribute | What it does |
| --- | --- |
| `seed` | Any text. The same seed always draws the same edges, tilt and wear, so a page looks the same on every visit. |
| `tilt` | A lean in degrees, or `auto` to let the seed choose a small one. |
| `color` | A colour from the palette of 22, or any CSS colour. |
| `loose` | Lets people pick the piece up, throw it and watch it settle. |
| `lift` | Raises the piece a little when the pointer is over it. |
| `enter` | Plays an entrance the first time the piece scrolls into view: `drop`, `slap`, `slide`, `peel`, `unroll`, `stamp` or `fade`. |
| `at` | Sticks the piece to an edge or corner of the piece it sits inside. |

Each element adds its own attributes on top. They are listed in `custom-elements.json` and in the TypeScript types.

## Events and methods

| Event | Fires when |
| --- | --- |
| `dc-grab` | Someone picks a loose piece up. |
| `dc-drop` | A thrown piece comes to rest. `event.detail` holds `x`, `y` and `rotation`. |
| `dc-tear` | A sheet is torn off a pad, or a stub is torn off a ticket. |
| `dc-open`, `dc-close` | An envelope opens or closes. |

```js
const ticket = document.querySelector('dc-ticket');
ticket.addEventListener('dc-tear', () => console.log('Enjoy the show.'));
ticket.tear();   // tear the stub off from code
ticket.mend();   // put it back

document.querySelector('dc-board').shuffle();  // throw the pieces around
document.querySelector('dc-board').tidy();     // put them back
```

## Sizing

Pieces size themselves to their content. A few CSS custom properties let you set a size directly:

```css
dc-photo   { --dc-size: 12rem; }
dc-tape    { --dc-length: 9rem; --dc-width: 2rem; }
dc-board   { --dc-height: 32rem; }
dc-note    { --dc-hand: 'Caveat', cursive; }   /* the handwriting font */
```

## React

The package includes thin React components with typed props. Events arrive as `onGrab`, `onDrop`, `onTear`, `onOpen` and `onClose`.

```jsx
import { Board, Note, Photo } from 'decoupage/react';

export function Desk() {
  return (
    <Board surface="cork" layout="scatter" loose>
      <Note color="lemon" tilt="auto" onDrop={(e) => save(e.detail)}>Buy film</Note>
      <Photo frame="polaroid" caption="Sunday" />
    </Board>
  );
}
```

## Vue, Svelte and Astro

Import the library once and use the tags.

```vue
<script setup>
import 'decoupage';
</script>

<template>
  <dc-note color="lemon" tilt="auto" @dc-drop="saved = true">Back at two.</dc-note>
</template>
```

Vue needs to know that `dc-` tags are custom elements. In `vite.config.js`:

```js
vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('dc-') } } })
```

## The catalogue as data

Every ready-made piece is also available as data, which is useful for building a picker of your own.

```js
import { CATALOGUE, ELEMENTS, GROUPS } from 'decoupage/meta';

CATALOGUE[0];
// { id: 'white-paper', group: 'paper', name: 'White paper', html: '<dc-paper material="white">White paper</dc-paper>' }
```

Importing `decoupage/meta` does not register any element, so it is safe on a server.

## Editor support

- TypeScript types are included for the elements, the React components and the catalogue data.
- `custom-elements.json` follows the Custom Elements Manifest format.
- For tag and attribute completion in VS Code, add this to `.vscode/settings.json`:

```json
{ "html.customData": ["./node_modules/decoupage/html-data.json"] }
```

## Accessibility

- Decorative pieces such as tape, pins and marks are hidden from screen readers.
- `<dc-button>` is a real button or link. It takes focus, works from the keyboard and takes part in forms.
- Tearable tickets, pads and envelopes can be operated from the keyboard.
- Entrances and throws are switched off when the visitor prefers reduced motion.

## Make a piece of your own

```js
import { DcElement, define } from 'decoupage';

class Doily extends DcElement {
  static props = { size: '6rem' };
  static css = `:host{display:inline-block} .d{width:var(--s);aspect-ratio:1;border-radius:50%;background:var(--dc-c,#fff)}`;
  render() {
    return `<div class="d" style="--s:${this.get('size')}"><slot></slot></div>`;
  }
}
define('my-doily', Doily);
```

Your element gets `seed`, `tilt`, `color`, `loose`, `lift`, `enter` and `at` for free.

## Develop

```sh
npm install
npm run build   # bundles, types and editor data
npm test        # renders all 305 pieces and checks them
```

## Support

If Decoupage adds a little paper to your interface, you can support the work by [sponsoring me on GitHub](https://github.com/sponsors/AkshitTiwarii). A star on this repository also helps other people find it, and bug reports and ideas are welcome in the [issues](https://github.com/AkshitTiwarii/decoupage/issues).

## Licence

MIT. Made by [Akshit Tiwari](https://github.com/AkshitTiwarii).

## More Open-Source Libraries by Akshit Tiwari

[Pocket Worlds](https://pocketworld.akshittiwari.cv) · [Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv)  
[Chartcoal](https://chartcoal.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/decoupage) or follow [@akshittiwarii](https://x.com/akshittiwarii).

[Canonical documentation](https://akshittiwari.cv/libraries/decoupage) · [Community showcase](https://akshittiwari.cv/showcase)

## Attribution (Optional)

Visible credit is off by default. No backlink is required. Keep the MIT notice when redistributing code.

Import the helper only if needed. Give the host `position: relative` and enough room in the lower right.

```js
import { createCredit } from 'decoupage/credit'
const credit = createCredit({ showCredit: true })
if (credit) host.append(credit)
// On unmount
credit?.remove()
```

## Colophon / Credit Snippet

```md
Built with [Decoupage](https://akshittiwari.cv/libraries/decoupage)
```

```html
Built with <a href="https://akshittiwari.cv/libraries/decoupage">Decoupage</a>
```
