#!/usr/bin/env node
/**
 * AKQA Component Builder — token resolver
 *
 * Reads all token JSON files, resolves every {reference} to its raw value,
 * and writes the resolved map to figma/plugin/resolved-tokens.json for
 * inspection or use in other tooling.
 *
 * Run: node figma/build-plugin.js
 *
 * Note: code.js has token values baked in and does NOT need this script to
 * run before using the plugin. Re-run this only if you want to audit resolved
 * values or extend the plugin with additional tokens.
 */

const fs   = require('fs')
const path = require('path')

const TOKEN_DIR = path.join(__dirname, '..', 'tokens')
const OUT_FILE  = path.join(__dirname, 'plugin', 'resolved-tokens.json')

// ── Load all token files ──────────────────────────────────────────────────────

const files = [
  'base/colors.json',
  'base/typography.json',
  'base/spacing.json',
  'base/effects.json',
  'semantic/colors.json',
  'semantic/typography.json',
  'component/button.json',
  'component/card.json',
  'component/navigation.json',
  'component/hero.json',
]

let merged = {}
for (const file of files) {
  const raw = JSON.parse(fs.readFileSync(path.join(TOKEN_DIR, file), 'utf8'))
  merged = deepMerge(merged, raw)
}

// ── Flatten to path → raw value map ──────────────────────────────────────────

function flatten(obj, prefix = '') {
  const out = {}
  for (const [key, val] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${key}` : key
    if (val !== null && typeof val === 'object' && 'value' in val) {
      out[p] = val.value
    } else if (val !== null && typeof val === 'object') {
      Object.assign(out, flatten(val, p))
    }
  }
  return out
}

const flat = flatten(merged)

// ── Resolve all {references} ──────────────────────────────────────────────────

function resolve(value, depth = 0) {
  if (depth > 12) return value
  if (typeof value === 'string') {
    const m = value.match(/^\{(.+)\}$/)
    if (m && m[1] in flat) return resolve(flat[m[1]], depth + 1)
    return value
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, depth + 1)]))
  }
  return value
}

const resolved = {}
for (const [k, v] of Object.entries(flat)) {
  resolved[k] = resolve(v)
}

// ── Write output ──────────────────────────────────────────────────────────────

fs.writeFileSync(OUT_FILE, JSON.stringify(resolved, null, 2))
console.log(`✓ Wrote ${Object.keys(resolved).length} resolved tokens → ${OUT_FILE}`)

// ── Helpers ───────────────────────────────────────────────────────────────────

function deepMerge(target, source) {
  const out = { ...target }
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && k in out && typeof out[k] === 'object') {
      out[k] = deepMerge(out[k], v)
    } else {
      out[k] = v
    }
  }
  return out
}
