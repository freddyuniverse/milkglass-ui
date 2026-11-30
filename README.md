# Milkglass UI

A soft, tactile component library: milky frosted panels, pillowy raised controls, recessed wells and miniature 3D icons on a grainy dusk gradient. React + TypeScript with platform-neutral tokens. Light and dark.

- **Docs / showcase:** https://freddyuniverse.github.io/milkglass-ui/
- **Spec:** [STYLE-SPEC.md](STYLE-SPEC.md), the rules behind every surface, shadow, radius and icon.
- **Tokens:** `tokens/tokens.json` → `node scripts/build-tokens.mjs` → `site/src/lib/styles/tokens.css` (CSS vars `--mg-*`, light + dark) and `tokens/build/tokens.native.json` (for React Native).
- **Library source:** `site/src/lib` (import from `site/src/lib/index.ts`).
- **3D icons:** `site/public/icons3d/{512,1024}/<name>.{png,webp}`, transparent, 41 icons across music, fashion, creator, finance and everyday UI. The prompt template is in `icons/PROMPT.md` and the cut-out pipeline is `scripts/cutout.py`.

## Develop

```bash
cd site && npm install
npm run dev          # docs site
BASE=/milkglass-ui/ npx vite build   # static build → ../dist
```

Accents: blue is for acting (`--mg-accent-*`). Peach is for noticing (`--mg-accent2-*`): record, live, new and warm highlights.
