// ─────────────────────────────────────────────────────────────────────────────
// AKQA Component Builder · Figma Plugin
//
// Generates all core AKQA-styled components in the current Figma file,
// with fills, strokes, typography, and spacing pre-applied from the
// design token system in tokens/.
//
// To regenerate after token changes: node figma/build-plugin.js
// ─────────────────────────────────────────────────────────────────────────────

// ─── Resolved token values ───────────────────────────────────────────────────

function hex(h) {
  const v = h.replace('#', '')
  return {
    r: parseInt(v.slice(0, 2), 16) / 255,
    g: parseInt(v.slice(2, 4), 16) / 255,
    b: parseInt(v.slice(4, 6), 16) / 255,
  }
}

const C = {
  black:    hex('#000000'),
  black900: hex('#0A0A0A'),
  black800: hex('#1A1A1A'),
  white:    hex('#FFFFFF'),
  offWhite: hex('#FAFAFA'),
  gray100:  hex('#EDEDED'),
  gray200:  hex('#D9D9D9'),
  gray300:  hex('#BFBFBF'),
  gray400:  hex('#9E9E9E'),
  gray500:  hex('#757575'),
  gray600:  hex('#616161'),
  gray700:  hex('#424242'),
}

// Font descriptors — overwritten by loadFonts() if brand fonts are available
const F = {
  displayBold:  { family: 'Inter', style: 'Bold' },
  displayBlack: { family: 'Inter', style: 'ExtraBold' },
  displaySemi:  { family: 'Inter', style: 'SemiBold' },
  textReg:      { family: 'Inter', style: 'Regular' },
  textMed:      { family: 'Inter', style: 'Medium' },
  textSemi:     { family: 'Inter', style: 'SemiBold' },
}

async function loadFonts() {
  const NHGD = 'Neue Haas Grotesk Display'
  const NHGT = 'Neue Haas Grotesk Text'

  // Always load Inter fallbacks first so they're guaranteed available
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' })
  await figma.loadFontAsync({ family: 'Inter', style: 'Medium' })
  await figma.loadFontAsync({ family: 'Inter', style: 'SemiBold' })
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })
  await figma.loadFontAsync({ family: 'Inter', style: 'ExtraBold' })

  // Try brand display font
  try {
    await figma.loadFontAsync({ family: NHGD, style: 'Bold' })
    await figma.loadFontAsync({ family: NHGD, style: 'Black' })
    await figma.loadFontAsync({ family: NHGD, style: 'SemiBold' })
    F.displayBold  = { family: NHGD, style: 'Bold' }
    F.displayBlack = { family: NHGD, style: 'Black' }
    F.displaySemi  = { family: NHGD, style: 'SemiBold' }
  } catch (_) {
    // Font not available in this Figma account — Inter fallback is already set
  }

  // Try brand text font
  try {
    await figma.loadFontAsync({ family: NHGT, style: 'Regular' })
    await figma.loadFontAsync({ family: NHGT, style: 'Medium' })
    await figma.loadFontAsync({ family: NHGT, style: 'SemiBold' })
    F.textReg  = { family: NHGT, style: 'Regular' }
    F.textMed  = { family: NHGT, style: 'Medium' }
    F.textSemi = { family: NHGT, style: 'SemiBold' }
  } catch (_) {
    // Font not available — Inter fallback is already set
  }
}

// ─── Shared helpers ───────────────────────────────────────────────────────────

function solid(color, opacity = 1) {
  return [{ type: 'SOLID', color, opacity }]
}

function noFill() {
  return []
}

function setPadding(node, t, r, b, l) {
  node.paddingTop    = t
  node.paddingRight  = r
  node.paddingBottom = b
  node.paddingLeft   = l
}

function hStack(node, gap, align = 'CENTER') {
  node.layoutMode              = 'HORIZONTAL'
  node.primaryAxisSizingMode   = 'AUTO'
  node.counterAxisSizingMode   = 'AUTO'
  node.itemSpacing             = gap
  node.counterAxisAlignItems   = align
}

function vStack(node, gap, align = 'MIN') {
  node.layoutMode              = 'VERTICAL'
  node.primaryAxisSizingMode   = 'AUTO'
  node.counterAxisSizingMode   = 'AUTO'
  node.itemSpacing             = gap
  node.counterAxisAlignItems   = align
}

// Creates and fully styles a text node.
// opts.width → fixed-width wrapping text (textAutoResize = HEIGHT)
// opts.fill  → set after appending to a parent auto-layout to fill container width
function makeText(content, font, size, color, opts = {}) {
  const t = figma.createText()
  t.fontName = font
  if (opts.width) {
    t.resize(opts.width, 100)
    t.textAutoResize = 'HEIGHT'
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT'
  }
  t.characters = content
  t.fontSize   = size
  t.fills      = solid(color)
  if (opts.letterSpacing !== undefined) t.letterSpacing = opts.letterSpacing
  if (opts.lineHeight    !== undefined) t.lineHeight    = opts.lineHeight
  if (opts.textCase)                    t.textCase      = opts.textCase
  return t
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function buildNavigation() {
  const nav = figma.createComponent()
  nav.name = 'Navigation/Light'
  nav.resize(1440, 64)
  nav.layoutMode            = 'HORIZONTAL'
  nav.primaryAxisSizingMode = 'FIXED'
  nav.counterAxisSizingMode = 'FIXED'
  nav.primaryAxisAlignItems = 'SPACE_BETWEEN'
  nav.counterAxisAlignItems = 'CENTER'
  setPadding(nav, 0, 80, 0, 80)
  nav.fills        = solid(C.white)
  nav.strokes      = solid(C.gray100)
  nav.strokeWeight = 1
  nav.strokeAlign  = 'OUTSIDE'

  // Logo
  const logo = makeText('AKQA', F.displayBold, 18, C.black, {
    letterSpacing: { unit: 'PERCENT', value: 4 },
  })
  nav.appendChild(logo)

  // Nav links
  const links = figma.createFrame()
  links.name  = 'Links'
  links.fills = noFill()
  hStack(links, 32)
  for (const label of ['Work', 'About', 'Studios', 'Contact']) {
    links.appendChild(makeText(label, F.textMed, 14, C.black))
  }
  nav.appendChild(links)

  // CTA button
  const cta = figma.createFrame()
  cta.name  = 'CTA'
  cta.fills = solid(C.black)
  hStack(cta, 0)
  cta.primaryAxisAlignItems = 'CENTER'
  setPadding(cta, 12, 24, 12, 24)
  cta.appendChild(makeText('Get in Touch', F.textMed, 13, C.white, {
    letterSpacing: { unit: 'PERCENT', value: 12 },
    textCase: 'UPPER',
  }))
  nav.appendChild(cta)

  // Dark variant
  const navDark = nav.createInstance()
  navDark.name            = 'Navigation/Dark'
  navDark.fills           = solid(C.black)
  navDark.strokes         = solid(C.black800)
  // Swap text colors on instance (user can detach + restyle)

  // Return the light master; dark instance positioned below
  return { light: nav, dark: navDark }
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function buildHero() {
  const W = 1440
  const H = 900
  const SIDE = 80
  const BOTTOM_PAD = 128

  const hero = figma.createComponent()
  hero.name         = 'Hero/Default'
  hero.resize(W, H)
  hero.fills        = solid(C.black)
  hero.clipsContent = false

  // Build text nodes (dimensions available after setting characters + font)
  const eyebrow = makeText('Design & Innovation', F.textMed, 10, C.gray300, {
    letterSpacing: { unit: 'PERCENT', value: 16 },
    textCase: 'UPPER',
  })

  const headline = makeText('We are AKQA', F.displayBlack, 120, C.white, {
    letterSpacing: { unit: 'PERCENT', value: -4 },
    lineHeight:    { unit: 'PERCENT', value: 110 },
  })

  const sub = makeText(
    'A design and innovation company\ncreating the future of connected experiences.',
    F.textReg, 20, C.gray300,
    {
      width:      640,
      lineHeight: { unit: 'PERCENT', value: 160 },
    }
  )

  // CTA row
  const ctaRow = figma.createFrame()
  ctaRow.name  = 'CTA Row'
  ctaRow.fills = noFill()
  hStack(ctaRow, 16)

  const btnPrimary = figma.createFrame()
  btnPrimary.name  = 'CTA/Primary'
  btnPrimary.fills = solid(C.white)
  hStack(btnPrimary, 0)
  btnPrimary.primaryAxisAlignItems = 'CENTER'
  setPadding(btnPrimary, 16, 32, 16, 32)
  btnPrimary.appendChild(makeText('Our Work', F.textMed, 14, C.black, {
    letterSpacing: { unit: 'PERCENT', value: 12 },
    textCase: 'UPPER',
  }))
  ctaRow.appendChild(btnPrimary)

  const btnSecondary = figma.createFrame()
  btnSecondary.name        = 'CTA/Secondary'
  btnSecondary.fills       = noFill()
  btnSecondary.strokes     = solid(C.white)
  btnSecondary.strokeWeight = 1
  btnSecondary.strokeAlign  = 'INSIDE'
  hStack(btnSecondary, 0)
  btnSecondary.primaryAxisAlignItems = 'CENTER'
  setPadding(btnSecondary, 16, 32, 16, 32)
  btnSecondary.appendChild(makeText('Contact', F.textMed, 14, C.white, {
    letterSpacing: { unit: 'PERCENT', value: 12 },
    textCase: 'UPPER',
  }))
  ctaRow.appendChild(btnSecondary)

  // Append all children, then set positions working bottom → top
  hero.appendChild(eyebrow)
  hero.appendChild(headline)
  hero.appendChild(sub)
  hero.appendChild(ctaRow)

  ctaRow.x   = SIDE
  ctaRow.y   = H - BOTTOM_PAD - ctaRow.height

  sub.x      = SIDE
  sub.y      = ctaRow.y - 48 - sub.height

  headline.x = SIDE
  headline.y = sub.y - 32 - headline.height

  eyebrow.x  = SIDE
  eyebrow.y  = headline.y - 16 - eyebrow.height

  return hero
}

// ─── Buttons ─────────────────────────────────────────────────────────────────

const BTN_SIZES = {
  sm: { px: 24, py: 10, fs: 12 },
  md: { px: 32, py: 16, fs: 14 },
  lg: { px: 40, py: 20, fs: 16 },
}

const BTN_VARIANTS = {
  Primary:   { bg: C.black, fg: C.white, border: null },
  Secondary: { bg: C.white, fg: C.black, border: C.black },
  Ghost:     { bg: null,    fg: C.black, border: null },
}

function buildButton(variant, size) {
  const v = BTN_VARIANTS[variant]
  const s = BTN_SIZES[size]

  const btn = figma.createComponent()
  btn.name = `Button/${variant}/${size.toUpperCase()}`
  hStack(btn, 0)
  btn.primaryAxisAlignItems = 'CENTER'
  btn.counterAxisAlignItems = 'CENTER'
  setPadding(btn, s.py, s.px, s.py, s.px)
  btn.fills        = v.bg ? solid(v.bg) : noFill()
  btn.cornerRadius = 0

  if (v.border) {
    btn.strokes      = solid(v.border)
    btn.strokeWeight = 1
    btn.strokeAlign  = 'INSIDE'
  }

  btn.appendChild(makeText('Button Label', F.textMed, s.fs, v.fg, {
    letterSpacing: { unit: 'PERCENT', value: 12 },
    textCase: 'UPPER',
  }))

  return btn
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function buildCard() {
  const card = figma.createComponent()
  card.name = 'Card/Default'
  vStack(card, 16)
  card.counterAxisSizingMode = 'FIXED'
  card.resize(400, card.height) // width fixed; height hugs content
  setPadding(card, 32, 32, 32, 32)
  card.fills        = solid(C.white)
  card.strokes      = solid(C.gray100)
  card.strokeWeight = 1
  card.strokeAlign  = 'INSIDE'
  card.cornerRadius = 0

  const category = makeText('Category', F.textMed, 10, C.gray500, {
    letterSpacing: { unit: 'PERCENT', value: 16 },
    textCase: 'UPPER',
  })
  card.appendChild(category)
  category.layoutSizingHorizontal = 'FILL'

  const title = makeText('Card Headline', F.displaySemi, 24, C.black900, {
    lineHeight: { unit: 'PERCENT', value: 120 },
  })
  card.appendChild(title)
  title.layoutSizingHorizontal = 'FILL'

  // Body text fills container width and auto-resizes height
  const body = figma.createText()
  body.fontName        = F.textReg
  body.textAutoResize  = 'HEIGHT'
  body.characters      = 'Supporting copy that describes the content of this card in one or two sentences.'
  body.fontSize        = 16
  body.fills           = solid(C.gray600)
  body.lineHeight      = { unit: 'PERCENT', value: 160 }
  card.appendChild(body)
  body.layoutSizingHorizontal = 'FILL'

  return card
}

// ─── Work Card ────────────────────────────────────────────────────────────────

function buildWorkCard() {
  const W = 600
  const H = Math.round(W * 9 / 16) // 337px — 16:9

  const card = figma.createComponent()
  card.name         = 'Card/Work'
  card.resize(W, H)
  card.fills        = solid(C.black)
  card.cornerRadius = 0
  card.clipsContent = true

  // Image placeholder
  const img = figma.createRectangle()
  img.name  = 'Image (replace me)'
  img.resize(W, H)
  img.fills = solid(C.gray700)
  card.appendChild(img)

  // Dark gradient overlay
  const overlay = figma.createRectangle()
  overlay.name  = 'Overlay'
  overlay.resize(W, H)
  overlay.fills = [{
    type: 'GRADIENT_LINEAR',
    gradientTransform: [[0, 1, 0], [-1, 0, 1]],
    gradientStops: [
      { color: { ...C.black, a: 0   }, position: 0.35 },
      { color: { ...C.black, a: 0.7 }, position: 1    },
    ],
  }]
  card.appendChild(overlay)

  // Text block — positioned at bottom-left
  const block = figma.createFrame()
  block.name  = 'Text'
  block.fills = noFill()
  vStack(block, 8)

  block.appendChild(makeText('Branding · Strategy', F.textMed, 10, C.gray300, {
    letterSpacing: { unit: 'PERCENT', value: 16 },
    textCase: 'UPPER',
  }))

  block.appendChild(makeText('Project Title', F.displayBold, 32, C.white, {
    lineHeight:    { unit: 'PERCENT', value: 120 },
    letterSpacing: { unit: 'PERCENT', value: -2 },
  }))

  card.appendChild(block)
  block.x = 32
  block.y = H - 32 - block.height

  return card
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  figma.currentPage.name = '🧩 AKQA Components'

  figma.notify('Loading fonts…')
  await loadFonts()

  figma.notify('Building components…')

  // ── Navigation ──────────────────────────────────────────────────────────────
  const { light: navLight, dark: navDark } = buildNavigation()

  // ── Hero ────────────────────────────────────────────────────────────────────
  const hero = buildHero()

  // ── Buttons ─────────────────────────────────────────────────────────────────
  const btnPrimSm = buildButton('Primary',   'sm')
  const btnPrimMd = buildButton('Primary',   'md')
  const btnPrimLg = buildButton('Primary',   'lg')
  const btnSecSm  = buildButton('Secondary', 'sm')
  const btnSecMd  = buildButton('Secondary', 'md')
  const btnSecLg  = buildButton('Secondary', 'lg')
  const btnGhSm   = buildButton('Ghost',     'sm')
  const btnGhMd   = buildButton('Ghost',     'md')
  const btnGhLg   = buildButton('Ghost',     'lg')

  // ── Cards ───────────────────────────────────────────────────────────────────
  const card     = buildCard()
  const workCard = buildWorkCard()

  // ── Canvas layout ───────────────────────────────────────────────────────────
  const PAD = 80

  // Nav (light + dark side by side)
  navLight.x = 0
  navLight.y = 0
  navDark.x  = 0
  navDark.y  = navLight.height + 16

  // Hero below navs
  hero.x = 0
  hero.y = navDark.y + navDark.height + PAD

  // Button grid: 3 rows (Primary / Secondary / Ghost) × 3 cols (SM / MD / LG)
  const btnRows = [
    [btnPrimSm, btnPrimMd, btnPrimLg],
    [btnSecSm,  btnSecMd,  btnSecLg],
    [btnGhSm,   btnGhMd,   btnGhLg],
  ]
  let btnY = hero.y + hero.height + PAD
  for (const row of btnRows) {
    let btnX = 0
    for (const btn of row) {
      btn.x  = btnX
      btn.y  = btnY
      btnX  += btn.width + 24
    }
    btnY += Math.max(...row.map(b => b.height)) + 24
  }

  // Cards
  const cardY   = btnY + PAD
  card.x        = 0
  card.y        = cardY
  workCard.x    = card.width + PAD
  workCard.y    = cardY

  // Fit all in view
  const all = [navLight, navDark, hero, ...btnRows.flat(), card, workCard]
  figma.currentPage.selection = all
  figma.viewport.scrollAndZoomIntoView(all)

  figma.notify('✅ AKQA components ready — 12 components created', { timeout: 5000 })
  figma.closePlugin()
}

main().catch(err => {
  figma.notify(`Error: ${err.message}`, { error: true })
  console.error(err)
  figma.closePlugin()
})
