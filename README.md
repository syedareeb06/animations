# React Bits Live Gallery & Selector

**Live Website:** [https://syedareeb06.github.io/animations/](https://syedareeb06.github.io/animations/)

Interactive live browser, customizer, and selector hub for all **242 free React Bits components** and **200 synthesized UI sound effects** (443 items total including `SoundEngine`).

## Live Links
- **Website (GitHub Pages):** https://syedareeb06.github.io/animations/
- **Repository:** https://github.com/syedareeb06/animations
- **Source Registry:** https://reactbits.dev/

## Features
- **Always-Live Inline Previews:** Every card animates live as you scroll, with real example text, local sample images, logos, and interactive controls.
- **Official Categories:** Organized into `Text Animations` (34), `Animations` (39), `Micro Interactions` (51), `UI Components` (49), `Backgrounds & Shaders` (69), `UI Sounds` (200), `Templates & Charts` (35 original React + CSS components), `Open-Source Catalog` (235 free items from Magic UI, Motion Primitives, and Aceternity UI Free), and `Get Started & Tools`.
- **Get Started & CLI Install:** Includes `Get Started & Tools` (shadcn/jsrepo CLI setup, `components.json` registry config, MCP Server & AI Skill setup, official `reactbits.dev/tools` links) plus per-component install commands inside every **`Customize ⤢`** modal.
- **Unified Global Search:** Search across all 712 items (`242` React Bits + `200` sounds + `35` original templates + `235` open-source items) simultaneously regardless of the active section.
- **Live Customize Panel:** Click **`Customize ⤢`** on any card to tweak sliders, colors, toggles, and text live, reset defaults, or copy the exact `<Component ... />` JSX snippet.
- **Selection Basket:** Select the exact animations and sounds you want (`localStorage` persisted) and copy a ready-to-paste prompt + `npm install` command.
- **Smart Performance & Recovery:** Lazy chunk loading, `IntersectionObserver` viewport mounting, pagination per section, `ErrorBoundary` isolation, and automatic stale-chunk reload recovery.

## Local Development
```bash
npm install --legacy-peer-deps
npm run dev
```

## Production Build
```bash
npm run build
```

*(Note: Components sourced from React Bits free registry are licensed under MIT + Commons Clause.)*
