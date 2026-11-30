# Milkglass UI — Style Spec

> Milky frosted acrylic objects resting on an atmospheric, grainy dusk gradient.
> Tactile like premium hardware; quiet like stationery. Light by default, the same material at night in dark mode.

Source of truth for values: `tokens/tokens.json` → `scripts/build-tokens.mjs` → CSS variables (`--mg-*`) and `tokens/build/tokens.native.json` (React Native).

---

## 1. The five laws

1. **The gradient lives behind; the objects are light.** Saturated colour stays in the backdrop. Components are near-white with a lavender tint. Blue is for the one thing you should press.
2. **Milky, not glassy.** Panels are translucent at 84%, with a 22px blur. The gradient only bleeds faintly through the edges. No high-contrast glassmorphism, no rainbow borders, no 40% white panes.
3. **Every object has a body.** Each one has a top rim highlight (an inset 1px white line), a contact shadow (tight, 1–2px) and an ambient shadow (wide, soft, negative spread). Never a single hard drop shadow.
4. **Raised or recessed: nothing is flat.** Controls are raised (pills, knobs, buttons). Tracks, wells and fields are recessed. Pressing turns raised into recessed.
5. **Small, calm type.** 11–14px UI text, dark slate and never black, with generous padding. Headings are the only large type, and they stay at weight 600 at most.

## 2. Colour

### Ramps (tokens `palette.*`)
| Ramp | Use | Key stops |
|---|---|---|
| `ink` (lavender-grey neutrals) | text, surfaces, borders | 50 `#f5f5fb` panel · 100 `#eff0f8` · 500 `#8a8fa0` secondary text · 800 `#2b2f3a` primary text |
| `blue` (primary accent) | primary actions, selection, progress | 500 `#6d95ff` gradient top · 600 `#4f7bf5` gradient bottom · 700 `#3e64e0` ink |
| `peach` (secondary accent) | warm highlights, record, live, "new", gains/badges, 2nd chart series | 300 `#ffbfa0` · 500 `#f8936c` · 700 `#c5613f` ink |
| `lavender` | tints, selected rows, chart fills | 100 `#ece8ff` · 300 `#c5bcf3` |
| `night` (dark-mode material) | dark panels and wells | 950 `#0b081d` → 400 `#6a64a8` |
| `backdrop` | gradient stops only | aubergine `#1c0f3a` · indigo `#271a63` · royal `#3550f0` · periwinkle `#8d95ef` · lavender haze `#c9c2ef` · peach glow `#f7dccb` · cream `#fcefe4` |

### Why peach is the secondary accent
The reference backdrop ends in a warm peach and cream glow. That's the only warm note in the whole composition, and it sits directly opposite the blue on the colour wheel. Using it as accent #2:
- gives complementary contrast. Blue means "act" and peach means "notice", and the two never compete because peach is lighter and softer.
- ties the components back to the backdrop, so the system feels lit by the same sunset.
- avoids lavender, which is already the tint of every neutral surface. A lavender accent would read as "slightly darker panel" and muddy the hierarchy.

Peach is never used as a large fill behind text. Use it for dots, small pills, record buttons, icons, chart series and badges.

### Semantic roles (per theme; CSS `--mg-text-*`, `--mg-surface-*`, `--mg-border-*`, `--mg-accent-*`, `--mg-accent2-*`)
| Role | Light | Dark |
|---|---|---|
| text.primary | `#2b2f3a` | `#eceeff` |
| text.secondary | `#8a8fa0` | `#a2a6c6` |
| text.tertiary | `#aeb3c6` | `#6f7398` |
| surface.panel | `rgba(244,244,251,.84)` + blur 22 | `rgba(34,28,74,.62)` + blur 26 |
| surface.raised | white → `#f7f7fc` vertical | `#3a3480` → `#2c2666` |
| surface.recessed | `#e8e9f3` | `#150f35` |
| surface.field | `#ffffff` | `#1b1542` |
| border.subtle | `rgba(96,104,150,.14)` | `rgba(200,205,255,.10)` |
| border.rim (top highlight) | `rgba(255,255,255,.95)` | `rgba(255,255,255,.14)` |
| accent fill | `#6d95ff → #4f7bf5` | `#7b9fff → #4f7bf5` |

Contrast: primary text on panel is 11.9:1 (light) and 13.1:1 (dark). Secondary text on panel is 3.2:1, so it's only for supporting text 12px and up, never for the only label on a control.

## 3. Backdrop recipe

The backdrop has four layers (component `<Backdrop>`):
1. **Base**: a vertical linear gradient, top to bottom: aubergine `#1c0f3a` 0%, indigo `#271a63` 16%, royal `#3550f0` 40%, periwinkle `#6f80f2` 56%, haze `#abacee` 70%, lilac `#e6d3ea` 84%, peach `#f7dccb` 93%, cream `#fcefe4` 100%.
2. **Atmosphere**: three large blurred radial glows, which keep the blue from reading as a flat poster:
   - a lavender haze at the top-left (rgba(170,160,255,.35), 60% radius)
   - a deep indigo vignette at the top-right
   - a warm peach bloom at bottom centre (rgba(255,210,180,.55))
3. **Desaturation veil**: a 6% `#c9c2ef` wash in `soft-light` mode, which knocks the royal blue down from electric to rich.
4. **Grain**: an SVG `feTurbulence` (baseFrequency .9, 2 octaves, stitched), tiled at 160px, `mix-blend-mode: overlay` at 16% (20% in dark). Without grain it looks like a CSS demo; with grain it looks like film.

**Dark mode** uses the same structure at night: `#07051a → #120c33 → #1d2580 → #2c2f86 → #3a3070 → #4a3358 → #573a4c`. The peach becomes a dim ember at the bottom. Panels float above it as deep indigo frosted acrylic, never pure black.

## 4. Surface tiers (low → high)

| Tier | Component | Fill | Radius | Shadow token |
|---|---|---|---|---|
| 0 Backdrop | `Backdrop` | gradient + grain | – | – |
| 1 Tray | `Tray` | white→`#f1f1f9` rim + recessed well `#e9e9f4` | 36 outer / 26 well | `shadow.tray` + `shadow.trayWell` |
| 2 Panel | `Panel`, section cards | `surface.panel` + blur | 26 (section), 18 (card) | `shadow.panel` |
| 3 Raised control | Button, knob, chip, segment pill | `surface.raised` | pill / circle / 14 | `shadow.raised`, `raisedLg` |
| 3b Floating | Menu, Toast, Tooltip, Sheet | panelSolid | 18 | `shadow.float` |
| −1 Recessed | tracks, wells, fields, segmented track | `surface.recessed` / `field` | follows host | `shadow.recessed` |

The Tray is a physical object: a bright white bezel with an inner lavender-white well. Its rim is lit from above (inset `0 2px 0 #fff`) and it sits in a soft periwinkle halo (`0 0 90px -10px rgba(170,180,255,.35)`).

## 5. Shadow recipes

Every shadow stacks three or four layers: **rim** (inset 1px white at the top), **contact** (0 1px 2px, ~7%), **near** (0 4–10px, ~9–16%) and **ambient** (big blur with negative spread, ~25–30%). Shadows are tinted indigo (`rgb(31,24,80)` / `rgb(40,44,90)`) and never use grey or black in light mode.

- **raised** `inset 0 1px 0 #fff, 0 0 0 .5px rgba(70,76,120,.08), 0 1px 2px rgba(40,44,90,.07), 0 4px 10px -2px rgba(40,44,90,.09), 0 12px 22px -10px rgba(40,44,90,.16)`
- **pressed** `inset 0 2px 5px rgba(40,44,90,.16), inset 0 1px 1px rgba(40,44,90,.10), 0 1px 0 rgba(255,255,255,.8)`
- **recessed** `inset 0 1px 2px rgba(40,44,90,.10), inset 0 2px 7px rgba(40,44,90,.06), 0 1px 0 rgba(255,255,255,.85)`
- **accentGlow** `inset 0 1px 0 rgba(255,255,255,.38), inset 0 -1px 0 rgba(30,60,170,.18), 0 1px 2px rgba(50,90,220,.25), 0 6px 16px -4px rgba(79,123,245,.5)`
- Dark mode: the rim drops to 10–18% white, the shadows become black at 25–60%, and the accent glow is stronger. See `tokens.json`.

## 6. Radius scale
`xs 6 · sm 10 · md 14 · lg 18 · xl 22 · 2xl 26 · 3xl 36 · pill 999`
- Thumbnails 10–12, stacked/fanned cards 18, list-row cards 18, section cards 26, Tray 36, buttons, inputs, chips and search are pills. Icon buttons are circles.
- Nested radius rule: inner = outer − padding (e.g. Tray 36 with 10 padding gives a well of 26).

## 7. Spacing
A 4pt grid: `0 2 4 6 8 12 16 20 24 32 40 48 64 80`. Section-card padding is 20–24 (16 on phones). The gap between controls inside a card is 12. Pill horizontal padding is 18–22. Pills are 40px high by default (sm 32, lg 48). Icon buttons are 40 (sm 32, lg 52).

## 8. Type
Inter Variable (self-hosted), fallback SF Pro. Tabular numerals for data.
| Token | Size/Line | Weight | Use |
|---|---|---|---|
| caption | 11/14 | 500 | meta, timestamps, axis labels |
| label | 12/16 | 600, +0.01em | section-card labels ("Buttons"), field labels |
| bodySm | 13/18 | 400–500 | controls, chips, list subtitles |
| body | 14/20 | 400 | paragraphs, list titles (500) |
| bodyLg | 16/24 | 400 | lead text |
| title | 20/26 | 600, −0.01em | card titles |
| heading | 28/34 | 600, −0.02em | page sections |
| display / hero | 40/46 · 56/60 | 600, −0.025em | marketing only |

## 9. Motion
- Easing: `soft cubic-bezier(.22,1,.36,1)` for most moves; `spring cubic-bezier(.34,1.45,.64,1)` for knobs, toggles and pills landing; `press cubic-bezier(.4,0,.6,1)` for press-in.
- Durations: instant 90 · fast 160 · base 240 · slow 380 · lazy 560.
- **Press-in**: on `:active`, scale to .97 and swap to the `pressed` shadow over 90ms. Release springs back over 240ms.
- Switch knob: spring over 240ms. Segmented pill: slides with spring over 320ms. Sheet: slides from bottom with soft easing over 380ms. Toast: rises 8px and fades.
- Honour `prefers-reduced-motion` by cutting transforms and keeping opacity fades.

## 10. States
| State | Rule |
|---|---|
| Hover (pointer only) | raised lifts 1px (`translateY(-1px)`) and the ambient shadow grows; the fill brightens about 2%. No colour change. |
| Pressed | raised → `pressed` inset shadow, scale .97. The primary darkens 4% and loses its outer glow. |
| Focus-visible | `shadow.focusRing`, a 1.5px `#7b9fff` ring plus a 5px soft halo at 20%. Fields swap their border to 1.5px blue with the halo. |
| Selected | tabs get blue text plus a 2px blue underline with a soft glow; segments get a raised white pill; chips get a soft blue tint with blue ink. |
| Disabled | 45% content opacity, fill `fieldDisabled`, shadows flattened to `flat`, `cursor: not-allowed`. Never grey text on a grey pill below 3:1. |
| Error | the border becomes `status.danger` at 60%, with a 12px danger-ink helper text below. |

## 11. Line icons
A 24px grid with a 1.5px stroke, round caps and joins, and no fills, in currentColor (`text.secondary` by default, `accent` when active). The optical size is a 20px live area. About 40 icons ship in `src/lib/icons/LineIcon.tsx`.

## 12. 3D icons (Airbnb-style miniatures)
- Each one is a small scene or object pairing, not a glyph.
- Camera: a three-quarter isometric top-down view, about 35° elevation and rotated 30°. Key light comes from the upper left, with a soft contact shadow directly under the object.
- Materials are real but simplified: ceramic, felt, brushed metal, oak, leather and frosted acrylic. Colours are natural and slightly desaturated, picking up blue, peach and lavender where it fits.
- Delivery: transparent PNG/WebP at 1024 and 512. The contact shadow is kept as a semi-transparent indigo shadow, so icons sit correctly on light and dark surfaces. The object is framed at 78% of the canvas.
- The prompt template is in `icons/PROMPT.md`.

## 13. Do / Don't
- ✅ Light objects on a saturated backdrop. ❌ Saturated objects on a light backdrop.
- ✅ Three-layer indigo-tinted shadows. ❌ `box-shadow: 0 4px 6px rgba(0,0,0,.1)`.
- ✅ Grain on every backdrop. ❌ Smooth CSS gradients.
- ✅ Blue gradient pill for one primary action per view. ❌ Blue everywhere.
- ✅ 1.5px outline icons at slate-grey. ❌ Filled, multi-colour UI glyphs.
