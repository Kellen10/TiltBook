# TiltBook

A 3D book that tilts toward your cursor.

![The Singularity Is Near as a 3D book, tilting as a cursor moves over it](docs/tiltbook.gif)

It's a real box with six faces (cover, back, spine, page edges top, bottom, and side), so when it turns you see the thickness of the book instead of a flat card. Covers come from the [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers). If a cover fails to load, it falls back to a plain typeset cover.

A plain-JavaScript version of this runs the library shelf on [kellen.dev](https://kellen.dev).

## Run it

```bash
npm install
npm run dev
```

Then open [localhost:10001](http://localhost:10001) and move your mouse over the book.

## Use it

```tsx
import TiltBook from '@elements/visuals/TiltBook';

<TiltBook title="Snow Crash" author="Neal Stephenson" coverId={392508} />
```

Every prop is optional. With none, you get *The Singularity Is Near*.

| Prop | Default | What it does |
|---|---|---|
| `title`, `author` | Singularity Is Near, Ray Kurzweil | Printed on the spine and used for alt text |
| `coverId` | `400518` | Open Library cover id |
| `coverSrc` | built from `coverId` | Any image URL, if you'd rather not use Open Library |
| `tilt` | `20` | How far it can turn, in degrees |
| `restingRotateX`, `restingRotateY` | `4`, `18` | The angle it sits at when you're not touching it |
| `scale` | `1.06` | How much it grows on hover |
| `width`, `height`, `depth` | `300px`, `455px`, `44px` | Book size |

To find a cover id, search `https://openlibrary.org/search.json?q=TITLE&fields=title,cover_i` and take `cover_i`. Lookups by id aren't rate limited; ISBN lookups are.

## How it works

On `mousemove`, the cursor's position inside the book is turned into a rotation around the resting angle, with the CSS transition switched off so the book follows the mouse exactly. On `mouseleave`, the transition comes back (400ms ease) and the book settles. It rests turned 18° so the spine is visible, since a book facing you straight on just looks like a poster. Motion is turned off for anyone with reduced motion enabled.

The files that matter:

```
elements/visuals/TiltBook.tsx         the component
elements/visuals/TiltBook.module.css  the six faces and the shadow
common/open-library.ts                cover URL helper
pages/index.tsx                       the demo page
```

## Credits

The tilt motion is adapted from `FlippableTiltCard` in Internet Development Studio's [nextjs-css-agent-components](https://github.com/internet-development/nextjs-css-agent-components) (MIT), and this repo uses that project as its base (Next.js, plain CSS modules, its `global.css`). Cover images are from Open Library.
