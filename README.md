# AKQA Design System

A faithful, editable design system extracted from [akqa.com](https://www.akqa.com/), structured for **Figma** (via Token Studio), **Tailwind CSS**, and **JSON design tokens**.

---

## Architecture

```
tokens/
  $metadata.json          ← Token Studio set order
  $themes.json            ← Light / Dark theme definitions
  base/
    colors.json           ← Raw palette (black, white, gray, accent)
    typography.json       ← Font families, weights, sizes, tracking, leading
    spacing.json          ← 4px-base scale + grid/container values
    effects.json          ← Shadows, border radius, opacity, z-index, motion
  semantic/
    colors.json           ← Alias tokens (background, text, border, interactive)
    typography.json       ← Named text styles (display, h1-h6, body, label…)
  component/
    button.json           ← Primary, secondary, ghost variants + sizes
    card.json             ← Card + work-card tokens
    navigation.json       ← Nav bar tokens
    hero.json             ← Hero section tokens

tailwind/
  tailwind.config.js      ← Full Tailwind config driven by token values

figma/
  token-studio-config.json ← Import settings for Token Studio plugin
  README.md               ← Step-by-step Figma setup guide
```

---

## Design Language

| Attribute      | Value |
|----------------|-------|
| **Primary color** | Black `#000000` |
| **Background**    | White `#FFFFFF` |
| **Typeface**      | Neue Haas Grotesk Display / Text |
| **Corner radius** | `0px` — sharp corners throughout |
| **Grid**          | 12-col, 80px page margin (desktop), 16px (mobile) |
| **Motion**        | 200ms, sharp cubic-bezier `(0.25, 0.1, 0.25, 1)` |
| **Design philosophy** | Editorial minimalism · High contrast · Bold typography |

---

## Figma Setup

### 1. Install Token Studio

In Figma, open the plugin panel → **Browse plugins** → search **"Tokens Studio for Figma"** → Install.

### 2. Import tokens

1. Open Token Studio in your Figma file.
2. Go to **Settings** → **Sync** → select **Local document**.
3. Click the **Load** / **Import** button.
4. Paste or upload the contents of the `tokens/` folder (each JSON file maps to a token set).
5. Token Studio will read `$metadata.json` to order the sets and `$themes.json` for theme definitions.

### 3. Apply styles

- Once loaded, click **Apply to document** — Token Studio will generate:
  - **Color styles** from `semantic/colors`
  - **Text styles** from `semantic/typography`
  - **Effect styles** from `base/effects` (shadows)
- Component tokens (button, card, nav) are available as references for your Figma components.

### 4. Create your components

Use the token references in your Figma component properties:
- Fill → `semantic/color/background/primary`
- Stroke → `semantic/color/border/DEFAULT`
- Text → `text/body`, `text/h1`, etc.
- Spacing → `spacing/8` (32px), `spacing/4` (16px), etc.

### 5. Amend tokens

Edit any `.json` file in `tokens/` and re-sync in Token Studio. Your Figma styles and components update automatically.

---

## Tailwind Setup

```bash
# Install Tailwind if not already installed
npm install -D tailwindcss

# Copy the config
cp tailwind/tailwind.config.js ./tailwind.config.js

# Add to your CSS entry point
# @tailwind base;
# @tailwind components;
# @tailwind utilities;
```

### Key Tailwind classes from this system

| Token | Tailwind class |
|-------|---------------|
| Black background | `bg-black` |
| White text | `text-white` |
| Display typeface | `font-display` |
| Black (900) weight | `font-black` |
| -0.04em tracking | `tracking-tighter` |
| 1.1 line-height | `leading-tight` |
| 32px spacing | `p-8` / `m-8` |
| 80px spacing | `p-20` / `m-20` |
| No border radius | `rounded-none` |

### Example component

```html
<!-- AKQA-style hero -->
<section class="min-h-screen bg-black text-white flex flex-col justify-end p-20">
  <p class="font-text text-10 tracking-caps uppercase text-gray-300 mb-6">
    Design &amp; Innovation
  </p>
  <h1 class="font-display font-black text-160 leading-tight tracking-tighter">
    We are AKQA
  </h1>
  <p class="font-text text-20 leading-relaxed text-gray-300 max-w-content mt-8">
    A design and innovation company creating the future of connected experiences.
  </p>
  <div class="flex gap-4 mt-12">
    <a href="#" class="bg-white text-black font-medium text-14 tracking-caps uppercase px-8 py-4 transition-normal ease-sharp hover:bg-gray-200">
      Our Work
    </a>
    <a href="#" class="border border-white text-white font-medium text-14 tracking-caps uppercase px-8 py-4 transition-normal ease-sharp hover:bg-white hover:text-black">
      Contact
    </a>
  </div>
</section>
```

---

## Token Naming Convention

Tokens follow the **3-tier pattern**:

```
base → semantic → component
```

| Tier | Purpose | Example |
|------|---------|---------|
| **Base** | Raw values, no meaning | `color.black.900` = `#0A0A0A` |
| **Semantic** | Meaningful aliases | `semantic.color.text.primary` → `{color.black.900}` |
| **Component** | Scoped to a UI component | `component.button.primary.background` → `{semantic.color.interactive.primary}` |

Never use base tokens directly in components — always go through semantic aliases so theming works correctly.

---

## Updating Tokens

1. Edit the relevant `.json` file in `tokens/`
2. Re-sync in Token Studio (Settings → Sync → Push/Pull)
3. Run your build — Tailwind picks up changes from `tailwind.config.js`
4. Commit the JSON changes for version control

---

## References

- [Tokens Studio for Figma](https://tokens.studio/)
- [W3C Design Tokens spec](https://design-tokens.github.io/community-group/format/)
- [Tailwind CSS docs](https://tailwindcss.com/docs)
- [Neue Haas Grotesk — MyFonts](https://www.myfonts.com/collections/neue-haas-grotesk-font-linotype)
