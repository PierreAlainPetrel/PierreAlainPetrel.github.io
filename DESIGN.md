---
name: Pierre-Alain Petrel — Developer Portfolio
description: A boot-up cyberpunk terminal — departures-board content inside a CRT monitor world, with a real interactive shell as its signature interaction.
colors:
  board: "#050806"
  board-raised: "#0a100c"
  board-deep: "#020403"
  frame: "#1c3226"
  frame-light: "#2e5240"
  ink: "#edf7ef"
  ink-muted: "#a3c2ae"
  ink-faint: "#6d8f79"
  live: "#3cff8a"
  live-dim: "#1e8c4f"
  dev: "#ffb459"
  dev-dim: "#b3792a"
  shipped: "#62d6ff"
  shipped-dim: "#2b8fb3"
  amber-board: "#0a0602"
  amber-ink: "#ffe9c2"
  amber-live: "#ffb340"
  amber-dev: "#ff7a4d"
  amber-shipped: "#e8d27a"
typography:
  display:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.02
  label:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.04em"
    fontVariation: "uppercase"
  body:
    fontFamily: "'Barlow', 'Helvetica Neue', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "0.85rem"
    fontWeight: 500
    letterSpacing: "0.02em"
rounded:
  sm: "2px"
  md: "3px"
  lg: "4px"
  xl: "6px"
  pill: "999px"
spacing:
  1: "0.4rem"
  2: "0.8rem"
  3: "1.6rem"
  4: "2.4rem"
  5: "4rem"
  6: "6.4rem"
  7: "9.6rem"
components:
  button-primary:
    backgroundColor: "{colors.live}"
    textColor: "{colors.board}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.85em 1.3em"
    glow: "0 0 1px rgba(var(--live-glow),.9), 0 0 24px rgba(var(--live-glow),.55), 0 0 68px rgba(var(--live-glow),.28)"
  board-row-flap:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "0.3em 0.5em"
  board-row-flap-live:
    textColor: "{colors.live}"
    rounded: "{rounded.sm}"
    glow: "0 0 16px rgba(var(--live-glow),.25)"
  board-row-flap-dev:
    textColor: "{colors.dev}"
    rounded: "{rounded.sm}"
    glow: "0 0 16px rgba(var(--dev-glow),.22)"
  board-row-flap-shipped:
    textColor: "{colors.shipped}"
    rounded: "{rounded.sm}"
    glow: "0 0 16px rgba(var(--shipped-glow),.22)"
  terminal-window:
    backgroundColor: "rgba(3, 8, 5, 0.94)"
    borderColor: "{colors.live-dim}"
    rounded: "{rounded.xl}"
    glow: "0 0 1px rgba(var(--live-glow),.8), 0 0 40px rgba(var(--live-glow),.22)"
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
