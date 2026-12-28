# Pictures

Each folder holds one kind of picture. Most are WebP, sized for a phone or tablet screen, and load only
when something on the page needs them.

| Folder | What's in it | Where it's used |
| --- | --- | --- |
| `looks/` | One painting for each painted look (theme), and four David Roberts lithographs (`roberts-…`, 1839) for Holy Land | `js/art/art.js`, `styles/looks.css` |
| `looks/edges/` | The border down each side of the screen, cut from that look's own picture by `tools/make-look-edges.py` | `styles/looks.css` |
| `looks/pages/` | Pictures of the drawn looks' headers, shown softly behind their pages. `tools/make-look-pages.mjs` takes them, then `tools/make-look-edges.py` shrinks them | `styles/looks.css` |
| `nativity/` | The Nativity look and Christmas card, in layers so the star can sparkle: the land, the star and the borders. `tools/paint-nativity.py` cuts them from the full artwork | `js/art/art.js`, `js/art/christmas.js`, `styles/looks.css` |
| `season/` | The paintings of the look that changes through the year | `seasonSrc()` in `js/art/art.js` |
| `holidays/` | Characters, frames and trims for the games, one folder per season. `…-lids` is the same character with its eyes closed, so it can blink | `js/games/season-art.js` |
| `journal/` | The journal book's two designs. Olive Grove: `cover` and `grove`. Traditional: `border`, `scroll` and `rule`. SVG, so they print sharp | `js/screens/journal-book.js` |
| `kids/` | Characters, animals and props for the kids' storybooks, on clear backgrounds. `noah_praying.webp` is Noah in a praying pose | `js/art/picture-book.js` and the `pages-…` files beside it |
| `maps/` | Shaded land for the maps at four zoom levels, made by `tools/build-map-relief.py` | `js/screens/maps.js` |

Everything else on screen is drawn in code as SVG, in `js/art/`.

## Adding a picture

1. Save it as WebP, about 1,600 pixels on its long side for a look and 256 for a character.
2. Put it in the folder above that fits, with a short lowercase name.
3. Name it where it is used. `npm test` checks that every picture named by its full path is really there.
