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

The home page asks the visitor to choose. The **geek** interface (`/geek/`) is described in the rest of this document. The **classic** interface (`/classic/`) is described just below. Both read the same content files, and each header links to the same page in the other interface.

### Classic: a wall of posters

- **Idea:** one flat poster per product, pasted edge to edge. The poster is the project's summary (name, one line, true status); everything else is on the project page.
- **Colour:** each poster owns its product's colours (`.poster--<slug>` in `classic.css`). Pink `#ffb3d1` is the person: first poster, open rows, footer, chooser. The rest is `#111` on white.
- **Type:** Anybody (variable width) for names and headings. `--s` sets the letter width and `--f` the size, so each name fills its poster. Hanken Grotesk for reading.
- **Art:** `Art.astro`. Taken from the products (BoothForge prints, Heroia's Estia, a VaultKeeeper screen) or drawn flat for them (BirdHelp's heart, the EquiRange grid, the PokerPulse curve, the MonSyndicFacile building). The petrel is the family name.
- **Motion:** posters react on hover, and a poster grows into its project page (view transition). Both are off with reduced motion.
- **Text:** one line per project on the wall. If it needs a paragraph, it goes on the project page.
- **Never:** gradients, glass, rounded cards, small uppercase labels, text over a picture.

## Overview

**Creative North Star: "Boot Into The Board"**

The site is a CRT terminal you power on. A BIOS-style boot sequence types itself out on load; once it resolves, a draggable interactive shell (real commands: `help`, `whoami`, `cv`, `projects`, `contact`, `matrix`, a joke) sits over a canvas-drawn particle network, and beneath it the same departures-board content architecture from the site's first pass (every project a row with a real status — LIVE / IN DEV / SHIPPED) now lives inside this machine rather than on a flat page.

This is a deliberate mid-build pivot: the site originally shipped in a restrained, glow-free "matte instrument panel" direction. The person it's for asked, explicitly, for the opposite — full cyberpunk/Matrix commitment, real neon, a CRT monitor, and a "wow" signature interaction, and said in so many words that recruiter-scanning-speed was not the priority: *"je m'en fous du recruteur, je suis un artiste et je veux ça"*. The direction below reflects that brief, pinned over the category's usual "AI neon" calibration warning — the palette (near-black + saturated green/amber glow) is a known overused default in the abstract, but here it is brief-pinned, not defaulted into, and is built with enough specificity (a real BIOS boot, a real shell with real commands, a real particle simulation, a literal per-character flap-flip) to read as a committed world rather than reached-for decoration.

Two-family type pairing plus a mono third for data is unchanged from the first pass: Barlow Condensed for display/labels, Barlow for body, IBM Plex Mono for anything tabular, numeric, or terminal-voiced. What changed is everything about how light behaves: depth and status are now communicated with real glow (`box-shadow`/`text-shadow` in the status color, at low-medium intensity), a scanline + grain + vignette compositing stack sits over the whole page. There is no screen flicker: it was removed on purpose.

**Key Characteristics:**
- CRT world: scanlines, grain, vignette, all `prefers-reduced-motion`-gated
- Status color now *glows* (green/amber/blue), not just labels — glow is still status-scoped, never decorative elsewhere
- A canvas particle "signal" network animates behind the hero, mouse-reactive, pauses off-screen
- A phosphor toggle (SVG desk lamp) swaps the whole palette between green-phosphor (default) and amber-phosphor — both dark CRT worlds, never a light/paper theme
- The signature interaction is a real thing, not an animation: a boot sequence, then a draggable terminal with working commands and a Matrix-rain easter egg
- Board rows keep their departures-board grammar, but status flaps now resolve with a literal per-character 3D flip instead of a flat reveal

## Colors

### Primary (green phosphor — default theme)
- **Live Green** (#3cff8a): status accent for LIVE, the primary CTA fill, the default lamp/glow color, and the terminal's text color. Dimmed pair **Live Dim** (#1e8c4f) for borders. Its glow uses the raw triplet `--live-glow: 60, 255, 138` so every glow shadow can set its own alpha.

### Secondary
- **Dev Amber** (#ffb459) — IN DEV status accent and glow. Dimmed pair **Dev Dim** (#b3792a).
- **Shipped Cyan** (#62d6ff) — SHIPPED status accent and glow. Dimmed pair **Shipped Dim** (#2b8fb3).

### Neutral
- **Board Black** (#050806), **Board Raised** (#0a100c), **Board Deep** (#020403) — three near-black steps; raised = panels, deep = boot screen / terminal backdrop.
- **Frame** (#1c3226) and **Frame Light** (#2e5240) — borders, now tinted green rather than neutral steel, so hairlines read as "circuit," not "steel."
- **Ink** (#edf7ef) primary text, **Ink Muted** (#a3c2ae) secondary, **Ink Faint** (#6d8f79) tertiary — all tinted toward the phosphor hue rather than true neutral gray.

### Four phosphor themes (`data-theme`: `green` [default/unset] → `amber` → `paper-green` → `paper-purple`, cycled in that order by the mascot toggle)
- **`amber`** — same dark-CRT structure as green, different hue: Board #0a0602, Ink #ffe9c2, Live #ffb340, Dev #ff7a4d, Shipped #e8d27a. `color-scheme: dark`.
- **`paper-green`** — the system's first actual light background: Board #f3f7f2, Ink #10200f, Live #1f8a4e, Dev #a4610a (shared dev hue, see below), Shipped #1f5c85 (shared shipped hue). `color-scheme: light`. Glow shadows drop to lower alpha (`--glow-cta`/`--glow-soft`/`--glow-text` all reduced) since heavy glow reads wrong on a light ground.
- **`paper-purple`** — same light structure, accent swapped to violet: Board #f6f3f8, Ink #1c1226, Live #7c2fd6, Dev/Shipped same shared hues as paper-green.
- Both `paper-*` themes reuse one amber-family `dev` (#a4610a) and one blue `shipped` (#1f5c85) so status meaning stays legible across all four themes; only the `live`/accent hue and the background/ink pair change per theme.

The `--lamp-glow` triplet always matches that theme's `live-glow`, so the toggle's own halo visibly changes color with it.

### Named Rules
**The Status-Glow Rule.** Glow (`box-shadow`/`text-shadow` using a status color's `-glow` triplet) is reserved for elements that carry LIVE/IN DEV/SHIPPED meaning (flaps, matching borders, the current-stage journey marker) *or* for the small set of "powered-on" elements that represent the machine itself being alive: the primary CTA, the terminal window chrome, the lamp toggle's halo, the schematic node hover state. It never decorates plain prose or inert containers.

**The Phosphor-Pair Rule.** Every color token exists in both a green-phosphor and an amber-phosphor value, switched by `[data-theme]`. A new token must be added to both blocks in `global.css` at once — there is no token that exists in only one phosphor mode.

## Typography

**Display Font:** Barlow Condensed. **Body Font:** Barlow. **Mono Font:** IBM Plex Mono. Unchanged from the pre-pivot system — the pivot changed light and motion, not the type pairing, which already read as "terminal signage" (condensed grotesk) + "readable prose" (plain grotesk) + "data/status" (mono) before the CRT direction made that reading literal.

### Named Rules
**The Mono-For-Data Rule** (carried over): status flaps, stack tags, terminal content, and the footer rights line render in IBM Plex Mono with `tabular-nums`. The terminal's entire body — prompt, log, input — is mono; this is now also a narrative rule (a shell is monospace) as well as a data-typography one.

## Layout

Unchanged single-column, 76rem-capped container with the fluid inset padding scale from the first pass. What's new: three fixed full-viewport overlay layers stack above all page content — `.grain` (SVG turbulence noise, blend-mode overlay, opacity ~0.05), `.scanlines` (repeating horizontal hairlines, blend-mode multiply, opacity 0.5), `.crt-vignette` (radial darkening at the edges). All three overlays are `pointer-events: none` and purely additive; none of them affect layout or hit-testing.

## Elevation & Depth

The flat "no shadow" rule from the first pass is retired. Depth now comes from two devices used together: the original raised-panel-plus-border pattern (unchanged: `--board-raised` fill, 1px `--frame` border) for structural panels, *and* colored glow shadows for anything meant to read as active/powered. A panel can have both (e.g. the case-study screenshot frame: a live-tinted border *and* a soft ambient glow).

### Named Rules
**The Two-Depth Rule.** Structural depth (this is a panel, sitting above the board) is border + raised fill, same as before. Energetic depth (this is switched on) is glow. Don't reach for glow to solve a structural depth problem, and don't reach for a plain border where something is meant to look powered.

## Shapes

Radii grew one step at the top end: 2px (chips, flaps, tags) and 3px (buttons, the original board/schematic panels) are unchanged; a new 4px still covers the CRT-era secondary panels, and a **6px** radius (`--rounded-xl`, new) is reserved for the terminal window and any other "floating device" chrome, distinguishing it from the flatter board panels beneath it. The lamp toggle button and its pulsing halo use a full `999px` pill/circle, also new — the only circular chrome in the system, reserved for the phosphor toggle.

## Components

### Buttons
Unchanged shape/label logic from the first pass (3px radius, Barlow Condensed 700 label, stacked mono sub-label), plus: the primary CTA now carries `--glow-cta` (a three-layer `box-shadow`: a 1px near-opaque core, a 24px 0.55-alpha bloom, a 68px 0.28-alpha ambient wash, all in the live-glow triplet) and a small pulsing dot (`.hero__cta-dot`) inside the button that fades in a 2s loop, reinforcing "this is live" rather than "this is a button."

### Board Row (signature component, upgraded)
Same 4-column grid as before (flap / name+tagline / stack tags / mono action), but the flap no longer text-scrambles as a whole string — it now splits into one `.flip-char` span per character (`perspective: 240px` on the flap, `transform-style: preserve-3d` per char) and each character runs its own GSAP timeline: two quick `rotateX` flips through random glyphs, landing on the real character on the third flip, staggered 50ms per character and by row via `IntersectionObserver`. This is a literal split-flap mechanical simulation, not a text effect. `aria-label` on the flap carries the full status text for assistive tech since the per-character spans are `aria-hidden`. Reduced-motion: characters render final text with no animation.

### Schematic (unchanged from first pass)
Bordered node-and-arrow pipeline diagram for private-repo case studies without a real screenshot. Now additionally carries `.grid-texture` (a faint two-axis linear-gradient grid at low opacity) and `.hud-corners` (four small bracket marks at the panel corners) — both read as "measurement/blueprint surface," which is the exception the mechanical detector's `codex-grid-background` rule explicitly carves out for grid textures; do not add the grid texture to non-technical panels.

### Boot Sequence (new signature component)
A full-viewport modal (`role="dialog"`, `aria-modal="true"`, a visually-hidden instruction paragraph, decorative `aria-hidden` on the rapidly-mutating `<pre>` itself) that types a BIOS-style log at a jittered ~8ms/character rate, fades out over 0.5s once done or skipped, and never repeats within a session (`sessionStorage`). Focus moves to the skip button on open and is returned to whatever was focused before boot on close; any keypress (not just clicking skip) advances past it; Tab is trapped on the single focusable control. Colors are hard-coded near-black/green regardless of phosphor theme — a POST screen is allowed to be its own fixed thing, like real hardware.

### Terminal (new signature component)
A draggable (GSAP `Draggable`, trigger = title bar) floating window, `rounded.xl` (6px), `terminal-window` glow + `backdrop-filter: blur`. Auto-opens (no forced focus) on the home page only; case-study pages show a small launcher icon instead so the shell doesn't obscure a shared case-study link's content. Real commands (`help`, `whoami`, `cv`, `projects`, `contact`, `clear`, `exit`, `matrix`, a joke), arrow-key history, Escape and backdrop-click to close. Toggled with the `inert` DOM property when closed so it's unreachable by keyboard/AT — it is not merely visually hidden. `matrix` triggers a full-viewport canvas Matrix-rain loop (katakana + alphanumeric glyphs, green, 40ms interval), dismissed by any keypress or click.

### Phosphor Toggle (mascot — updated component)
A small monitor-faced mascot (SVG: rounded-rect "face," two glowing circular "eyes," a stand) in a bordered square button, with a `radial-gradient` halo pulsing on a 3.6s loop (`--lamp-glow` triplet). Click cycles through four themes in order — `green → amber → paper-green → paper-purple` — via `document.documentElement.dataset.theme` and `data-order` on the button, persisted to `localStorage`; a blocking inline script in `<head>` reads that value before paint. Eyes render in the theme's `--live` color always; a `<g data-glasses>` pair of dark rounded-rect lenses sits above the eyes at rest (`opacity:0`, rotated/translated up) and drops into place with a deliberately bouncy `cubic-bezier(0.34, 1.56, 0.64, 1)` overshoot whenever a `paper-*` (light) theme is active — the one intentional exception to "no bounce/elastic easing" in this system, because the mascot reacting to light with sunglasses is the toggle's whole joke. Every click also fires a one-shot white radial `flash-pop` on the halo (0.5s), the "big action" a light-mode switch deserves.

**Named Rule — Cross-tree theme selectors live in `global.css`.** A selector matching `:root[data-theme=...]` from inside a component's own `<style>` block gets Astro's scoped-CSS hash appended and will silently fail to match the real `<html>` element (which never receives that hash). Any CSS rule that needs to react to the `data-theme` attribute on `<html>` — the mascot's glasses, the signal field's per-theme opacity, grain/scanline/vignette tuning — is written in `global.css` (a plain imported stylesheet, never scoped), not inside a component. This bit the build once already; don't reintroduce it.

### Signal Field (circuit board, not particles)
A `<canvas>` circuit-trace simulation behind the hero: a handful of right-angle polylines walked across a coarse grid (not a dot-and-line particle constellation — that read as a generic AI-template background and was deliberately replaced). Faint static traces plus small square "component" pads draw once per frame at low opacity; a handful of bright pulses travel along random traces with a fading trail and a glow head, respawning after a random delay when they reach the end. Pulse color cycles through the three status hues (`live`/`dev`/`shipped`) so the background echoes the board's own status vocabulary. `IntersectionObserver`-gated, reads live/dev/shipped glow triplets via `getComputedStyle` (not hardcoded per-theme branches) so it repaints correctly across all four themes, and renders one static frame under `prefers-reduced-motion`.

### Terminal Monitor Bezel (new)
The terminal's floating window is staged inside a CRT monitor casing, not a bare glass panel: `.term__bezel` (a beveled plastic-gradient frame, four corner "screws," a bottom name-plate reading "PAP·OS — MODEL 6 MONITOR" with a live LED dot) wraps `.term__screen` (the actual near-black terminal glass, with an inset vignette gradient standing in for screen curvature). The title bar (`.term__bar`, not the whole bezel) is the GSAP `Draggable` trigger, so dragging the "monitor" by its frame doesn't fight clicks/typing inside the screen content.

### Custom Cursor (new)
A small four-quadrant flag (red/green/blue/yellow squares, ~18° rotated) replaces the system cursor everywhere via a data-URI SVG on `cursor` — one size (30px) for `html`, a larger one (34px) on links/buttons/summaries/`[role=button]` so interactive targets read as "bigger flag." `.term__input` and other real text-entry fields explicitly reset to `cursor: text`, and rules governing them must stay more specific than the global cursor declaration (they're plain class selectors in `global.css`, not element-type selectors, so they win).

### Board Row Hover (new detail)
On hover/focus, a board row now gets a `›` chevron sliding in from the left margin (mono, `--live` color) plus a single ~0.22s `clip-path` glitch flicker (`row-glitch` keyframes: two brief horizontal-band displacements) layered under the existing soft gradient tint — a small, controlled "old terminal selection cursor + static blip" rather than a sustained effect. Reduced-motion disables the glitch keyframes, keeping the chevron and tint.

## Motion

- **Boot type-in:** ~8ms/character with a small random skip, jittered rather than linear-constant, so it reads as a real terminal rather than a CSS typewriter effect.
- **Flap flip (board rows):** per-character 3D `rotateX` flip, 2 random glyphs then the real one, 50ms stagger/char, `IntersectionObserver`-triggered per row.
- **Row reveal:** unchanged from the first pass — 0.6s fade+rise+blur-in, 70ms stagger per row, now `blur(4px)→0` added on top of the original opacity/translateY.
- **Scroll reveals (new, site-wide):** GSAP `ScrollTrigger.batch` on `[data-reveal]` groups (section headings, journey stops, case-study sections, the contact block) — opacity 0→1, `y: 28→0`, `blur(6px)→0`, 0.9s `power3.out`, 0.08s stagger within a batch, `once: true`.
- **Smooth scroll:** Lenis drives the whole page (`duration: 1.1`, cubic ease-out), synced to GSAP's ticker; anchor links (`#board`, `#journey`, `#contact`) scroll via Lenis with a 70px offset for the sticky header.
- **Lamp pulse:** 3.6s ease-in-out opacity/scale loop on the toggle's halo.
- All of the above collapse to a static, final-state render under `prefers-reduced-motion: reduce` — this is enforced per-component (boot, flap flip, row reveal, scroll reveals, signal field), not with one global switch, so check new motion against reduced-motion explicitly rather than assuming a shared guard covers it.

## Do's and Don'ts

### Do:
- **Do** give anything meant to read as "powered on" (CTA, terminal chrome, live status, the lamp) a glow shadow in its own status/phosphor color.
- **Do** keep the phosphor pair symmetric — a new color token needs a value in both the green and amber `:root` blocks.
- **Do** gate every new motion against `prefers-reduced-motion` individually; there is no single global kill-switch to rely on.
- **Do** use `inert` (not just CSS opacity/pointer-events) for any floating window-style UI when closed, so it drops out of the keyboard/AT tree.
- **Do** keep the terminal's command set real — every command should do something legible (print real content, navigate, or run a real easter egg), not a placeholder stub.

### Don't:
- **Don't** add glow to plain prose, inert containers, or anything that isn't status-bearing or "powered on" — the Status-Glow Rule still scopes it.
- **Don't** add a light/paper theme. The phosphor toggle swaps hue, never swaps to a light background.
- **Don't** auto-open the terminal, or force focus into it, on any page other than the home page — case-study pages are still real, shareable, link-target pages and shouldn't have their content obscured on load.
- **Don't** soften the boot/terminal/matrix chain into ambient decoration — it's this site's one authored signature interaction; diluting it into a background loop or a passive animation defeats the brief that asked for it.
- **Don't** reintroduce card-grid project tiles. The departures-board row (now living inside the CRT world) is still the only project-list pattern this system uses.
