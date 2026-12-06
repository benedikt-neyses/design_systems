# design_systems

A collection of design systems, each one taken from a website I like. Every system lives in its own folder and is ready to drop into a page: tokens, fonts, styled components, a small motion runtime, and a brand book. Nothing to install and no framework required.

## The systems

| System | Source site | Look | Prefix · JS global | Live reference |
|---|---|---|---|---|
| [DS_modern_minimal_1](DS_modern_minimal_1/) | Art Tech Report ([arttechreport.com](https://www.arttechreport.com/)) | Editorial report: saturated blue, condensed caps, 6px bento grid | `mm-` · `ModernMinimal` | [Open](https://claude.ai/artifact/MV8b1ppyCeLAwmx3pmEkqo) |
| [DS_modern_minimal_2](DS_modern_minimal_2/) | [shift5.io](https://shift5.io/) | Defence tech: signal orange on ink, huge grotesque, hairline grids | `mm2-` · `ModernMinimal2` | [Open](https://claude.ai/artifact/7BpY7YnTXNcQdTPL5BmF8a) |
| [DS_modern_1](DS_modern_1/) | [heronaiapp.com](https://heronaiapp.com/) | Architecture software: warm paper, ruler ticks, isometric drawings | `m1-` · `Modern1` | [Open](https://claude.ai/artifact/TH5rsxo7w9uwawDgTnhMRm) |
| [DS_retro_1](DS_retro_1/) | [angellist.com/2023](https://www.angellist.com/2023) | Year in review: teal-black, one accent per section, bracketed actions | `r1-` · `Retro1` | [Open](https://claude.ai/artifact/94Ht3zZny3DSx2Ci5bRTXp) |
| [DS_modern_tabs_1](DS_modern_tabs_1/) | [mosbyfiles.com](https://www.mosbyfiles.com/) | Case files: coloured folder tabs, stacked folders, paper dossiers | `mt1-` · `ModernTabs1` | [Open](https://claude.ai/artifact/LhDHUPtJjrGicpuSCRT3SH) |
| [DS_playful_1](DS_playful_1/) | [units.gr](https://units.gr/en/homepage/) | Student homes: flat colour cards on sand, numbered colour tiles, colour-wave buttons, paintable grid | `p1-` · `Playful1` | [Open](https://claude.ai/artifact/7n4rHC73tbURH13yWKGqxk) |

The live reference shows every token, type style and component running with its real motion. Start there to pick a system.

## What's in each folder

Every system has the same layout:

```
DS_<name>/
├── README.md              what's here, a usage snippet, how it was extracted
├── BRAND.md               brand book: voice, colour, type, layout, motion, states
├── tokens.css             all tokens as CSS variables + @font-face + type classes (load first)
├── tokens/
│   ├── tokens.json        tokens with usage notes and contrast ratios
│   └── tokens.dtcg.json   W3C Design Tokens format (Tokens Studio, Style Dictionary)
├── fonts/                 free (OFL) font files, shipped
│   └── licensed/          optional: licensed.css for the source's commercial fonts
├── components/
│   ├── bundle.css         every component's styles, namespaced by the system prefix
│   ├── bundle.js          framework-free motion runtime (window.<Global>)
│   ├── index.d.ts         TypeScript types for the runtime
│   └── <Component>/       README.md with usage rules + preview.html to open in a browser
└── assets/                icons, illustrations, textures, shaders
```

## How to use one

1. **Pick a system** from the table (or its live reference).
2. **Load three files**, in this order, and add the root class to `<body>`:

   ```html
   <link rel="stylesheet" href="DS_retro_1/tokens.css">
   <link rel="stylesheet" href="DS_retro_1/components/bundle.css">
   <script src="DS_retro_1/components/bundle.js"></script>

   <body class="r1-root">
     …markup from the component READMEs…
     <script>Retro1.auto();</script>
   </body>
   ```

3. **Copy component markup** from `components/<Component>/preview.html`. Each component README says when to use it and which `data-` attributes or runtime calls drive its motion.
4. **Use the tokens, not raw values**, for anything custom: `var(--…)` from `tokens.css`, or the JSON files if you feed a design tool or build pipeline.
5. **Follow `BRAND.md`** for the rules the tokens can't carry: tone of copy, how much accent colour, spacing rhythm, motion timing.

**Fonts.** Where the source site uses a commercial typeface, the system ships the closest free stand-in. If you own a licence, drop the font files into `fonts/licensed/` (git-ignored) and add `fonts/licensed/licensed.css` after `bundle.css`. Weights and font stacks switch over with no component changes. Each `fonts/licensed/README.md` lists the exact file names.

**Combining systems.** Class prefixes and JS globals are unique per system, so two systems can sit in one repo, but use one per page: their `tokens.css` files define the same variable names.
