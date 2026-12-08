# gabrielwllnb.dev — design system

A one-page, English-only signup for Gabriel Bartmanovicz's newsletter for junior developers. Next.js static export, TypeScript, Tailwind v4 (plain CSS in `app/globals.css`). The resume and portfolio live at resume.gabrielwllnb.dev.

Direction chosen on 7 December 2026: light, centred pitch, with blurred halftone light rising from the bottom of the first screen. It replaces the earlier Portuguese portfolio system.

## Tokens

- Paper `#fbfbfa`, text `#141416`, secondary text `#5c6067`, rules `#e3e3e0`.
- Red `#e10600` is the only accent: the full stop in the wordmark and headline, the Subscribe button, and the halftone. Links on hover use `#b01e15` for contrast.
- Halftone palette (faint to strong): `#f8d6cf #f3ad9f #ee8270 #e85741 #e3301f #e10600`.
- Type: Geist for everything, Geist Mono for fine print. Headline 600, `clamp(40px, 5.2vw, 72px)`, tracking -0.04em, line height 0.98. Lead 22px (20px on phones), body 16px.
- 12-column grid, 1280px max, 24px gutters; 4 columns below 760px.
- Radii: field 10px, button 6px.

## Layout

- The hero alone fills the first screen (`min-height: 100svh`): wordmark and a pause button at the top, then the headline, lead, body, email field and fine print, centred and set slightly above the middle.
- The footer (name, city, links) starts below the fold, separated by a 1px rule.

## Backdrop

- A canvas of halftone dots whose size rises from the bottom edge, strongest in the middle, drifting with a slow wave at about 30fps. Dots swell gently around the pointer.
- The canvas is blurred 3px so the dots read as soft light, not print.
- A still grey noise texture sits on top in overlay blend: it shows on the colour and leaves the paper clean. It does not move.
- A soft red radial bloom behind the dots breathes on an 8s loop.

## Motion

- Entrance: the hero text rises 14px out of a 6px blur, 900ms, staggered by 70ms, easing `cubic-bezier(.16,1,.3,1)`.
- The pause button in the header stops the halftone and the bloom (required for motion that runs longer than 5s).
- Reduced motion: no entrance, no animation; the halftone is drawn once and the pause button is hidden.
