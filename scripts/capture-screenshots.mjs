// scripts/capture-screenshots.mjs
//
// One-off capture of above-the-fold screenshots for client project portfolio images.
//
// Produces <slug>-desktop.webp (1440x900) and <slug>-mobile.webp (390x844,
// deviceScaleFactor 2), WebP quality 82, each under 250 KB, into public/images/work/.
//
// Playwright is used via a temporary install and is NOT added to package.json:
//
//   pnpm dlx playwright install chromium
//   pnpm add -D playwright   (temporary, removed after capture)
//   pnpm exec node scripts/capture-screenshots.mjs
//   pnpm remove playwright
//
// Any site that fails to load or shows a cookie/consent overlay is reported below;
// no page is edited to dismiss an overlay.
import { chromium } from 'playwright'
import { mkdir, writeFile, stat } from 'node:fs/promises'
import { join } from 'node:path'

const ROOT = process.cwd()
const OUT_DIR = join(ROOT, 'public', 'images', 'work')

const SITES = [
  { url: 'https://travelclasssa.com', slug: 'travel-class-sa' },
  { url: 'https://sikomining.co.za', slug: 'siko-mining-services' },
  { url: 'https://eclipsepower.co.za', slug: 'eclipse-power-energy' },
  { url: 'https://armstrongsvt.co.za', slug: 'armstrong-svt' },
  { url: 'https://lollybeautybar.co.za', slug: 'lolly-beauty-bar' },
  { url: 'https://nmas.co.za', slug: 'nmas-innovations' },
]

const DESKTOP_VIEWPORT = { width: 1440, height: 900 }
const MOBILE_VIEWPORT = { width: 390, height: 844, deviceScaleFactor: 2 }
const QUALITY = 82
const MAX_BYTES = 250 * 1024

// Common cookie/consent banner selectors. Detected but NOT dismissed.
const COOKIE_SELECTORS = [
  '[id*="cookie" i]',
  '[class*="cookie" i]',
  '[id*="consent" i]',
  '[class*="consent" i]',
  '[id*="gdpr" i]',
  '[class*="gdpr" i]',
]

async function hasCookieOverlay(page) {
  for (const selector of COOKIE_SELECTORS) {
    try {
      const locator = page.locator(selector)
      if ((await locator.count()) > 0 && (await locator.first().isVisible())) {
        return true
      }
    } catch {
      // Ignore selectors that error on a given page.
    }
  }
  return false
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const browser = await chromium.launch()
  const results = []

  for (const { url, slug } of SITES) {
    for (const [name, viewport] of [
      ['desktop', DESKTOP_VIEWPORT],
      ['mobile', MOBILE_VIEWPORT],
    ]) {
      const file = join(OUT_DIR, `${slug}-${name}.webp`)
      const contextOptions = { viewport }
      if (viewport.deviceScaleFactor) {
        contextOptions.deviceScaleFactor = viewport.deviceScaleFactor
      }
      let context
      try {
        context = await browser.newContext(contextOptions)
        const page = await context.newPage()
        await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
        // Network idle plus a further 1.5 seconds to let late paint settle.
        await new Promise((resolve) => setTimeout(resolve, 1500))

        let overlay = false
        try {
          overlay = await hasCookieOverlay(page)
        } catch {
          overlay = false
        }

        const buffer = await page.screenshot({
          fullPage: false,
          type: 'webp',
          quality: QUALITY,
        })
        await writeFile(file, buffer)

        const { size } = await stat(file)
        const over = size > MAX_BYTES ? ' (OVER 250 KB)' : ''
        const overlayTag = overlay ? ' [cookie/consent overlay present]' : ''
        console.log(`${file}: ${(size / 1024).toFixed(1)} KB${over}${overlayTag}`)
        results.push({ file, size, ok: true, overlay })
      } catch (error) {
        console.log(`${slug}-${name}.webp: FAILED — ${error.message}`)
        results.push({ file: `${slug}-${name}.webp`, url, ok: false, error: error.message })
      } finally {
        if (context) {
          await context.close().catch(() => {})
        }
      }
    }
  }

  await browser.close()

  const failures = results.filter((r) => !r.ok)
  const overlays = results.filter((r) => r.ok && r.overlay)
  console.log(`\nCaptured ${results.filter((r) => r.ok).length}/${results.length} screenshots.`)
  if (overlays.length) {
    console.log('Cookie/consent overlay detected (screenshot captured as-is, not dismissed):')
    for (const r of overlays) console.log(`  ${r.file}`)
  }
  if (failures.length) {
    console.log('Failed captures:')
    for (const r of failures) console.log(`  ${r.url} -> ${r.file}: ${r.error}`)
    process.exitCode = 1
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
