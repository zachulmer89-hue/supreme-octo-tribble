# Figma Setup Guide

## Option A — Component Builder Plugin (recommended)

Generates all components — Navigation, Hero, Buttons, Cards — **already styled** with
the resolved design token values. No manual linking required.

### Step 1 — Import the plugin

1. In Figma → **Plugins** menu → **Development** → **Import plugin from manifest…**
2. Navigate to `figma/plugin/manifest.json` in this repo and select it

### Step 2 — Run it

1. **Plugins** → **Development** → **AKQA Component Builder** → **Run**
2. The plugin loads fonts, builds all components, and zooms to fit them on a new
   page called **🧩 AKQA Components**

### What gets created

| Component | Variants |
|-----------|----------|
| `Navigation/Light` | Full-width 1440px nav |
| `Navigation/Dark` | Dark variant instance |
| `Hero/Default` | 1440×900, dark bg, headline + CTAs |
| `Button/Primary` | SM / MD / LG |
| `Button/Secondary` | SM / MD / LG |
| `Button/Ghost` | SM / MD / LG |
| `Card/Default` | 400px content card |
| `Card/Work` | 600×337px case-study card (16:9) |

### Fonts

The plugin tries to load **Neue Haas Grotesk Display / Text** first.
If your Figma account doesn't have those fonts, it falls back to **Inter** automatically.
No action needed either way.

### Regenerating after token changes

```bash
node figma/build-plugin.js   # writes figma/plugin/resolved-tokens.json for inspection
```

Then re-run the plugin in Figma to rebuild.

---

## Option B — Token Studio sync (styles only)

---

### Prerequisites

- A Figma account (Free or Professional)
- [Tokens Studio for Figma](https://tokens.studio/) plugin installed

---

### Step 1 — Install Tokens Studio

1. In Figma, press `⌘/` (Mac) or `Ctrl+/` (Win) → **Plugins**
2. Search **"Tokens Studio for Figma"**
3. Click **Run**

---

### Step 2 — Configure the sync source

Token Studio supports multiple sync providers. For a personal/editable setup:

| Option | Best for |
|--------|----------|
| **Local document** | Quick personal use, no version control |
| **GitHub** | Team collaboration, version-controlled tokens |
| **URL** | Read-only from a hosted JSON |

**Recommended**: Use **GitHub** so your token edits stay in sync with this repo.

1. In Token Studio → **Settings** tab → **Sync providers** → **Add new** → **GitHub**
2. Enter:
   - Repository: `your-org/supreme-octo-tribble`
   - Branch: `claude/design-system-akqa-SZkFf`
   - File path: `tokens/`
   - Token: your GitHub personal access token (repo scope)
3. Click **Save** → **Pull from GitHub**

---

### Step 3 — Token sets will load

You'll see these sets in the Token Studio panel:

| Set | Contents |
|-----|---------|
| `base/colors` | Full color palette |
| `base/typography` | Font families, sizes, weights |
| `base/spacing` | Spacing scale + grid |
| `base/effects` | Shadows, radius, motion |
| `semantic/colors` | Background, text, border, interactive |
| `semantic/typography` | Named text styles |
| `component/button` | Button variants |
| `component/card` | Card variants |
| `component/navigation` | Nav tokens |
| `component/hero` | Hero section tokens |

Enable **all sets** for the `Light` theme.

---

### Step 4 — Apply styles to your Figma file

1. Click **Themes** → select **Light**
2. Click **Apply to document**

Token Studio generates:
- **Local styles** for colors (from `semantic/colors`)
- **Text styles** for typography (from `semantic/typography`)
- **Effect styles** for shadows (from `base/effects`)

These appear in your Figma **Local styles** panel.

---

### Step 5 — Build your components

Create Figma components using the generated styles:

**Color styles to use:**
- `background/primary` — white page background
- `background/inverse` — black section background
- `text/primary` — main body text
- `text/on-dark` — text on dark backgrounds
- `border/subtle` — card borders, dividers
- `interactive/primary` — button fills

**Text styles to use:**
- `display-2xl` — hero headlines
- `h1` through `h6` — section headings
- `body`, `body-lg` — copy
- `label` — all-caps labels / eyebrows
- `overline` — category tags

**Spacing** — Token Studio exposes spacing as number tokens. Use these in Auto Layout gap and padding.

---

### Step 6 — Amend tokens

To customise the design system:

1. Edit any value directly in Token Studio's editor panel, OR
2. Edit the JSON files in `tokens/` and push to GitHub
3. Click **Pull from GitHub** in Token Studio → your Figma styles update instantly

---

### Recommended Figma file structure

```
📄 AKQA Design System
├── 📑 Cover
├── 📑 Foundations
│   ├── Colors
│   ├── Typography
│   ├── Spacing
│   ├── Effects & Motion
│   └── Grid
├── 📑 Components
│   ├── Buttons
│   ├── Cards
│   ├── Navigation
│   ├── Hero
│   └── Forms
└── 📑 Templates
    ├── Homepage
    ├── Work listing
    └── Case study
```

---

### Font licensing

The AKQA design system uses **Neue Haas Grotesk** (Display + Text weights).
Purchase a license at [MyFonts](https://www.myfonts.com/collections/neue-haas-grotesk-font-linotype) and install it locally before using Figma — otherwise Figma will fall back to Helvetica Neue.

**Free alternative:** [Inter](https://fonts.google.com/specimen/Inter) is a close open-source match.

---

### Troubleshooting

| Issue | Fix |
|-------|-----|
| Styles not appearing | Check all token sets are enabled in Token Studio |
| Aliases not resolving | Ensure `$metadata.json` set order is correct (base before semantic) |
| GitHub sync failing | Check your PAT has `repo` scope and the branch name matches exactly |
| Font missing | Install Neue Haas Grotesk locally or switch to Inter in `base/typography.json` |
