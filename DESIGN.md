---
name: Pierre-Alain Pétrel, developer portfolio
description: Two interfaces over the same content. Classic is a wall of flat posters, geek is a full-screen text-mode machine. The CV is a plain sheet shared by both.
colors:
  ink: "#111111"
  paper: "#ffffff"
  pink: "#ffb3d1"
  geek-bg: "#0a2a1e"
  geek-ink: "#d3f8e0"
  geek-hot: "#58ff98"
typography:
  poster:
    fontFamily: "'Anybody Variable', 'Arial Black', sans-serif"
  body:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
  machine:
    fontFamily: "'Departure Mono', ui-monospace, monospace"
  machine-text:
    fontFamily: "'Commit Mono', ui-monospace, monospace"
---

# Design System: Pierre-Alain Petrel — Developer Portfolio

## Two interfaces

The home page asks the visitor to choose. The **geek** interface (`/geek/`) is described at the end. The **classic** interface (`/classic/`) is described just below. Both read the same content files, and each header links to the same page in the other interface.

### Classic: a wall of posters

- **Idea:** one flat poster per product, pasted edge to edge. The poster is the project's summary (name, one line, true status); everything else is on the project page.
- **Colour:** each poster owns its product's colours (`.poster--<slug>` in `classic.css`). Pink `#ffb3d1` is the person: first poster, open rows, footer, chooser. The rest is `#111` on white.
- **Type:** Anybody (variable width) for names and headings. `--s` sets the letter width and `--f` the size, so each name fills its poster. Hanken Grotesk for reading.
- **Art:** `Art.astro`. Taken from the products (BoothForge prints, Heroia's Estia, a VaultKeeeper screen) or drawn flat for them (BirdHelp's heart, the EquiRange grid, the PokerPulse curve, the MonSyndicFacile building). The petrel is the family name.
- **Motion:** posters react on hover, and a poster grows into its project page (view transition). Both are off with reduced motion.
- **Text:** one line per project on the wall. If it needs a paragraph, it goes on the project page.
- **Never:** gradients, glass, rounded cards, small uppercase labels, text over a picture.

### Geek: the page is the machine

- **Idea:** one full-screen text-mode system. Files on the left, a character screen in the middle, a working shell at the bottom. No scrolling on desktop. It replaced a page with a boot overlay, a particle background and a hidden terminal.
- **The character screen** (`src/scripts/glyphs.ts`): each picture in `public/glyphs/` is sampled to a grid and typed with the words of the project's own stack. Pictures keep their real colours on a black background, 384 by 224; bright cells use dark letters. They sweep in once, bend under the pointer, then stop: no loop runs at rest.
- **Type:** Departure Mono for the machine, in multiples of 11 px where it is large. Commit Mono for sentences on project pages.
- **Colour:** four screens, switched by the `[•_•]` face (it wears sunglasses on the light ones): green, amber, paper-green, paper-purple. A new token needs a value in all four. The ground is tinted glass, not black. The picture screen stays dark everywhere.
- **Files:** `GeekLayout.astro` builds one file list used by the tree, the panes and the shell. Clicking a file prints the matching command, so the mouse teaches the shell.
- **Keyboard:** arrows walk the files, any letter goes to the shell, Tab completes, Escape leaves the input.
- **Without JavaScript:** every pane is shown one after the other; the shell and the screen are hidden.
- **Never:** screen flicker (removed at the owner's request), glow, scanline overlays, capital labels, fake commands that do nothing.

### CV

A white sheet in the classic fonts on the pink ground: no picture, no colour in the text, one letter page as a PDF, so applicant tracking tools read it in order. The portfolio link comes first in the contact line.
