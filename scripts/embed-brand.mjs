#!/usr/bin/env node
/**
 * Embed the PNG brand assets into client.js as data URLs.
 *
 * Usage:
 *   node scripts/embed-brand.mjs
 *
 * Replace assets/brand-lockup.png and assets/brand-emblem.png first.
 * The client bundle is intentionally dependency-free and loads the brand
 * artwork from constants so the theme stays a single portable file.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const clientPath = join(root, 'client.js')
const lockupPath = join(root, 'assets', 'brand-lockup.png')
const emblemPath = join(root, 'assets', 'brand-emblem.png')

const [client, lockup, emblem] = await Promise.all([
  readFile(clientPath, 'utf8'),
  readFile(lockupPath),
  readFile(emblemPath),
])

const dataUrl = (buffer) => `data:image/png;base64,${buffer.toString('base64')}`
const lockupRe = /const BRAND_LOCKUP = 'data:image\/png;base64,[^']*'/
const emblemRe = /const BRAND_EMBLEM = 'data:image\/png;base64,[^']*'/

if (!lockupRe.test(client) || !emblemRe.test(client)) {
  throw new Error('BRAND_LOCKUP / BRAND_EMBLEM constants were not found in client.js')
}

const next = client
  .replace(lockupRe, `const BRAND_LOCKUP = '${dataUrl(lockup)}'`)
  .replace(emblemRe, `const BRAND_EMBLEM = '${dataUrl(emblem)}'`)

await writeFile(clientPath, next)
console.log(`embedded brand assets into ${clientPath}`)
console.log(`  lockup: ${lockup.length} bytes -> ${dataUrl(lockup).length} chars`)
console.log(`  emblem: ${emblem.length} bytes -> ${dataUrl(emblem).length} chars`)
