# V3 — Hero scene implementation plan

This was a separate, static hero prototype at `/v3/` (Turkish) and `/v3/en/` (English). Owner review rejected its character art as visibly weaker than the original Girco style; those URLs now redirect to the original root site. Keep this as the scope record only, not as approved art direction.

## What to build

1. **Readable room, not a floating isometric island**
   - A close, human-height view into a complete creative studio.
   - Back wall, side returns, clear wall/floor boundary, and a perspective floor plane all stay inside the frame.
   - Large enough characters and work surfaces; no giant empty floor or tiny central focal point.
2. **One clear story beat**
   - Gleb (recognizable green oversized hoodie) and Sude working together at a shared production desk.
   - Screen/camera, laptop, notes, audio gear, shelves, framed work, plants, practical lamps and small personal objects make the room feel used.
3. **Color, light, and finish**
   - Layered violet/indigo ambient light, warm peach practical light, small red brand accents, luminous window reflections and restrained grain/glow.
   - Clean authored vector forms and soft depth; no random neon clutter, blanket bloom or uniform pixel filter.
4. **Countdown belongs to the set**
   - Live HTML digits positioned on a vector-built physical display standing on the desk.
   - It counts down to 1 January 2027 (Istanbul midnight); the date and digits are not baked into artwork.
5. **Responsive framing and motion**
   - Art-directed desktop (16:10-ish) and mobile (9:16) SVG compositions, not a crop of one canvas.
   - Brief light/ambient motion only; native page scroll and reduced-motion fallback.
6. **Public-safe shell**
   - Keep the existing short Turkish/English product statement and only the already-public social destinations.
   - No invented product capabilities, fake assistant, fake links, or unreleased claims.

## Files / deliverables

- `v3/index.html`, `v3/en/index.html` — independent entry pages.
- `v3/assets/main.css`, `v3/assets/main.js` — responsive shell, accessible live timer, language-specific labels.
- `v3/assets/scene-desktop.svg`, `v3/assets/scene-mobile.svg` — authored room and character compositions.
- This document — implementation scope and acceptance list.

## Acceptance list

- [ ] Scene reads as a furnished room at a glance, with walls and floor visible.
- [ ] Camera feels close to the founders and useful interior details, not centered on an empty isometric triangle.
- [ ] Gleb's green oversized hoodie, Sude, studio props, colored light and desk timer are all legible.
- [ ] Timer updates live and remains legible on the physical display.
- [ ] Desktop and mobile use distinct balanced compositions.
- [ ] Reduced-motion preference disables ambient animation.
- [ ] Existing root and V2 files remain untouched; English and Turkish paths both open directly.
- [ ] Social links remain real and public-safe.
