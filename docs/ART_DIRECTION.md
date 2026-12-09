# Art direction — Yaratıcı Ekip

> **Source of truth for visual production.** Use this guide for new illustrations, motion, crops, and visual QA. Keep product copy, links, page structure, and working interactions unchanged unless the owner asks otherwise. The current implementation target is V2 (`/v2/` and `/v2/en/`); the root site is not part of this visual pass.

## 1. Creative north star

Make the site feel like a frame from an original, character-led animated music video: two recognizable founders in a detailed, lived-in world with confident composition, warm personality, and a little retro-game energy. The illustration should carry story and emotion; the interface should remain fast, readable, and accessible.

Use the supplied frame as a *style reference*, not as a production asset:

![User-provided pixel-art / hip-hop animation reference: two characters in a car at night](references/01-car-scene.png)

The reference suggests a strong front-facing composition, two characters, a distinct vehicle silhouette, violet twilight, stars, city infrastructure, motivated headlights, pink reflections, depth, and a soft grain. The scene is compact but still tells a story. It is not an instruction to reproduce the car, artist's characters, exact drawing, or exact composition.

## 2. Brand translation

Borrow the *visual principles* of Girco and the user-supplied references, not their page, characters, text, or artwork:

- Keep Yaratıcı Ekip's dark, confident base, Girco-adjacent red accents, pixel display type, and playful startup voice.
- Let the main illustration use richer cinematic color and hand-drawn/cel-shaded forms. Retro character comes from pixel motifs, typography, and small interface details—not a heavy pixel filter over the entire image.
- Prefer one clear narrative action and distinctive silhouettes over generic abstract gradients or floating SaaS icons.
- Keep headline and controls as live HTML, not text baked into artwork.
- Avoid a slow sticky scrollytelling slider, scroll hijacking, and long transitions. Scrolling stays native; motion is brief, purposeful, and optional.

## 3. Illustration grammar

| Element | Direction |
|---|---|
| Composition | Frame the room as a complete, lived-in set: show the wall-to-floor junctions and enough floor to understand the space, while keeping the camera close enough that the founders and interior details carry the frame. Use a natural eye-level or modestly raised 3/4 view, not a centered isometric diamond/triangle with a large empty floor. Make a separate mobile composition instead of relying on a center crop. |
| Shapes and line | Organic contours and expressive perspective; dark colored outlines with varied weight. Strong outer silhouette, finer internal construction lines. A 2D/3D hybrid is fine for architecture or vehicles. |
| Characters | Original Gleb and Sude designs with stable proportions, recognizable faces, poses, clothing, folds, accessories, and shoes. Preserve the green oversized hoodie for Gleb. Do not imitate a reference artist's character designs. |
| Lighting | One motivated key light, colored rim/bounce light, local highlights, and contact shadows. Use light to guide attention, not blanket bloom. |
| Materials and details | Show believable seams, fasteners, reflections, wear, windows, cables, signage shapes, road marks, plants, and small props when they explain place or character. No readable generated signage. |
| Depth and texture | Layered atmospheric perspective and restrained grain. Keep edges clean at full size; avoid global pixelation, muddy shadows, random neon clutter, or glossy plastic 3D. |
| Detail density | One primary story beat, a few secondary beats, and supporting environmental details. The room should feel furnished and actively used—purposeful furniture, work surfaces, storage, lighting, and small personal objects—without random clutter. The headline area can be quieter; the rest of the scene should reward closer viewing. |

### Palette

The archive's colors are *proposed starting tokens*, not sampled values from Girco or the reference. Preserve brand identity and text contrast first.

| Role | Starting value | Use |
|---|---|---|
| Midnight | `#19152D` | Deep colored shadows / night scenes |
| Violet | `#5835A6` | Dominant atmospheric light when appropriate |
| Lavender | `#9864DF` | Secondary light, distant accents |
| Pink | `#F16B9A` | Reflections / small expressive accents |
| Peach | `#FF9566` | Warm practical light |
| Gold | `#FFD76A` | Small highlights / stars |
| Brand red | `#E30A17` | Keep for Yaratıcı Ekip UI and Girco-adjacent brand cues; do not force into every illustration |

Choose a dominant temperature and one or two supporting accents per scene. Do not use every swatch equally. Verify text and controls against WCAG contrast expectations; artwork may be atmospheric, UI text may not.

## 4. Site-specific asset map

This is an art-production map, not a content or product-architecture change. Final compositions should be previewed before implementation.

| Section | Visual job | Asset direction |
|---|---|---|
| Hero / countdown | Introduce the founders, creative-team premise, and 01.01.2027 launch | One original cinematic keyframe with Gleb and Sude in a coherent, richly furnished room. Keep the whole room legible (walls, wall-to-floor edges, and floor) while moving closer to the characters and useful interior detail; avoid an empty, centered isometric triangle. Integrate the countdown as a designed in-world object or a clear neighboring UI panel; never bake digits into the image. Prepare wide desktop and vertical mobile art direction. |
| Team | Make Gleb and Sude immediately recognizable | Character sheet first; then two cleanly separated portraits/full-body poses with expressions and clothing detail. Preserve tap-to-interact behavior. |
| Audience / community | Show the people and creative energy around Sude / Girco | A distinct community vignette, not a duplicate hero or a generic icon card. Existing links and copy stay live. |
| Build in public | Make progress concrete and human | A compact editorial timeline / workbench vignette. Keep the existing milestone text and progress meaning intact. |
| Social / footer | Keep navigation and social destinations obvious | UI-first, low visual noise. Use small derived pixel details only; do not let art obscure real links. |

## 5. Motion and responsive behavior

- No slow, pinned slider; no scroll lock or scroll hijack.
- Keep ambient motion short and restrained: a blink, breathing, a light flicker, a small environment loop, or a short entrance reveal. Do not animate every layer at once.
- Prefer a 4–8 second seamless loop only when it genuinely helps the scene. Keep camera and character identity stable; avoid morphing, flicker, arbitrary added objects, and drifting anatomy.
- Provide a static poster fallback, honor `prefers-reduced-motion`, and never make motion necessary to understand the content.
- Create and inspect explicit desktop and mobile compositions. Check at 360, 390, 768, and 1440 px; ensure faces, headline, countdown, and buttons stay visible without awkward cropping or horizontal overflow.
- Keep native page scrolling smooth. Avoid effects that cause layout shift or block the first screen.

## 6. Production workflow

1. **Audit and map:** identify the existing section, message, focal action, crop, and destination for each asset. Do not silently change copy or behavior.
2. **Style frame:** create one hero frame and its mobile crop from the approved references. Share for owner approval before expanding into other sections.
3. **Character / environment sheets:** establish Gleb and Sude views, expressions, clothing, props, and environment rules to maintain identity across frames.
4. **Key art:** produce section-specific original keyframes. Reuse the approved style frame and character sheets as references where supported.
5. **Art review:** manually inspect perspective, faces, hands, silhouette, linework, prop construction, text artifacts, grain, and crop. Fix artifacts before integration; do not accept an output just because it is generated.
6. **Motion only after still approval:** animate the approved frame, inspect the loop seam, then prepare a static fallback.
7. **Integrate:** use AVIF/WebP for static art and transparent PNG/WebP for separated layers where needed. Lazy-load below-fold art. Keep live copy and controls in HTML. Record dimensions, provenance, and rights.
8. **QA:** compare before/after at target widths, test reduced motion, links and interactions, loading/layout stability, and mobile legibility. Share screenshots and unresolved decisions.

### Initial performance budgets

- Aim for a compressed first-screen hero still around **≤ 500 KB** where quality allows; treat this as a target to measure, not a reason to visibly degrade the artwork.
- If a hero loop is approved, begin around **2–4 MB** and measure on mobile. Ship a poster first and avoid autoplay audio.
- Record image dimensions and encoded size in the asset manifest. Confirm real loading behavior after deploy.

## 7. Prompt seed for original artwork

Adapt the bracketed fields to the page's actual message. Attach owner-approved references and character sheets when the image tool supports it. This is a project prompt, not a copied prompt from the reference artist.

```text
Create an original cinematic hand-drawn 2D animated music-video frame for Yaratıcı Ekip, showing [specific action that communicates this section's real message]. Feature the two original founders Gleb and Sude with consistent, distinctive faces and proportions; Gleb wears his green oversized hoodie. Place them in [specific environment and time], with a strong readable silhouette, expressive organic dark-colored linework of varied weight, carefully constructed props, selective cel shading, layered atmospheric perspective, motivated warm key light and colored rim light, subtle analog grain, and a restrained palette built around [dominant scene temperature] with small [accent] highlights. Include a few meaningful environmental details that establish place and personality. Compose for [desktop wide / mobile vertical], with a quieter region at [copy position] for live website typography. Preserve polished illustration detail; retro energy may appear in pixels and graphic accents, but do not apply a heavy pixel filter. No text, logos, watermark, or imitation of existing characters/artwork.
```

**Avoid:** generic corporate vectors, empty geometric hills, mascot-only compositions, random neon clutter, excessive bloom, uniform thick outlines, muddy shadows, inconsistent perspective, stock-SaaS visuals, glossy plastic 3D, embedded text, watermarks, cloned reference characters, or unmotivated props.

## 8. References and provenance

### Owner-supplied primary references

The archive registers these Instagram posts as primary references. Automated viewing was unavailable during preparation; links are preserved for manual review and the included cropped image is the only frame directly inspected here.

- [Instagram reference 1](https://www.instagram.com/p/CNduyIppq7P/)
- [Instagram reference 2](https://www.instagram.com/p/CL7G91HppNu/)
- [Instagram reference 3](https://www.instagram.com/p/BsJS5vIhDS3/)
- [Instagram reference 4 — carousel image 4](https://www.instagram.com/p/CzBsSBvLkb4/?img_index=4)

### Additional research leads (not verified as primary references)

- [@rhymezlikedimez](https://www.instagram.com/rhymezlikedimez/)
- [@geekedcartoon](https://www.instagram.com/geekedcartoon/)
- [Secondary low-poly / motion example](https://alici.ai/formulas/media/geekedcartoon/9fbd6911-efe5-54fe-b462-98797d786335-geekedcartoon-low-poly-pokemon-hip-hop-ai-video) — motion technique only; not the primary hand-drawn target.

### Included image provenance and rights

`references/01-car-scene.png` was included in the owner-provided Art Direction Kit and described there as a crop from an earlier search-preview screenshot. The original author and original post have **not** been independently verified. Keep this file in the repository as a clearly labeled *reference only*. Do not ship it as final site art, trace/reproduce its characters, or use it as a commercial production asset unless the owner confirms the rights / obtains permission. Create original Yaratıcı Ekip artwork from the principles above.

## 9. Asset manifest template

Record one row per production asset before it ships.

| Field | Value |
|---|---|
| Path / filename | |
| Page section / purpose | |
| Desktop + mobile dimensions | |
| Format / encoded size | |
| Prompt / production notes | |
| Reference IDs used | |
| Generator, model, settings, seed (if applicable) | |
| Human edits / QA notes | |
| Rights / provenance | |
| Owner approval | Pending / approved / rejected |

## 10. Acceptance checklist

Score visual criteria 0–2 (absent / partial / strong). Target **14/16 or higher, with no zero**; owner approval remains required.

- [ ] Narrative: communicates a specific product idea.
- [ ] Detail: environmental and material detail feels intentional, not empty or noisy.
- [ ] Composition: focal hierarchy reads at thumbnail size.
- [ ] Depth: foreground, subject, middle distance, and background separate convincingly.
- [ ] Light: motivated lighting, color separation, local reflections, and contact shadows.
- [ ] Character: distinctive original designs with consistent anatomy and recognizable clothing.
- [ ] Craft: clean contours and coherent texture without obvious generation artifacts.
- [ ] Consistency: matches the approved style frame and the site's identity.
- [ ] Live text, links, and controls remain accessible and keyboard-operable.
- [ ] Desktop and mobile crops reviewed at 360 / 390 / 768 / 1440 px.
- [ ] Static fallback and reduced-motion behavior work.
- [ ] Asset size and loading behavior measured; no unexpected layout shift.
- [ ] Rights and source recorded; no unlicensed reference art used as production art.
- [ ] Before/after screenshots and unresolved choices are shared.
