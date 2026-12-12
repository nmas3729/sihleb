// Usage: UI_AUDIT_MODULES_DIR=/path/to/temp/node_modules node scripts/ui-audit.mjs
// For HTTPS localhost, set UI_AUDIT_BASE_URL and NODE_EXTRA_CA_CERTS to the proxy URL and certificate.
import { createRequire } from 'node:module'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const require = createRequire(import.meta.url)
const modulesDir = process.env.UI_AUDIT_MODULES_DIR
if (!modulesDir) throw new Error('UI_AUDIT_MODULES_DIR is required')

const { chromium, firefox, webkit } = require(join(modulesDir, 'playwright'))
const AxeBuilder = require(join(modulesDir, '@axe-core/playwright')).default

const baseUrl = process.env.UI_AUDIT_BASE_URL ?? 'http://127.0.0.1:3000'
const outputDir = '.ui-audit'
const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`)
if (!sitemapResponse.ok) throw new Error(`Could not load sitemap: HTTP ${sitemapResponse.status}`)
const sitemap = await sitemapResponse.text()
const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname)
const extraRoutes = [
  '/privacy-policy',
  '/terms',
  '/cookie-policy',
  '/web-design-benoni',
  '/web-design-boksburg',
  '/web-design-kempton-park',
  '/web-design-germiston',
  '/web-design-springs',
  '/web-design-brakpan',
  '/web-design-edenvale',
  '/web-design-bedfordview',
  '/free-website-audit',
  '/express',
  '/this-route-does-not-exist',
]
const routes = [...new Set([...sitemapRoutes, ...extraRoutes])]
const fullViewports = [
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 412, height: 915 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
]
const smallerViewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]
const browsers = [
  { name: 'chromium', type: chromium, viewports: fullViewports },
  { name: 'firefox', type: firefox, viewports: smallerViewports },
  { name: 'webkit', type: webkit, viewports: smallerViewports },
]
const legalRoutes = new Set(['/privacy-policy', '/terms', '/cookie-policy'])
const isLegal = route => legalRoutes.has(route)
const isArticle = route => route.startsWith('/insights/') && route !== '/insights'
const isCaseStudy = route => route.startsWith('/work/')
const isNotFound = route => route === '/this-route-does-not-exist'
const shouldHaveShowcase = route =>
  !isNotFound(route) && !isLegal(route) && !isArticle(route) && !isCaseStudy(route)
const screenshotFiles = []
const results = []

function record(resultsList, browser, viewport, route, check, passed, detail) {
  resultsList.push({
    browser,
    viewport: `${viewport.width}x${viewport.height}`,
    route,
    check,
    passed,
    detail,
  })
}

async function exposeScrollReveals(page) {
  const { step, height } = await page.evaluate(() => {
    const height = document.documentElement.scrollHeight
    const step = Math.max(240, window.innerHeight * 0.6)
    return { step, height }
  })
  for (let top = 0; top < height; top += step) {
    await page.evaluate(scrollTop => window.scrollTo({ top: scrollTop, behavior: 'instant' }), top)
    await page.waitForTimeout(30)
  }
  const unrevealed = page.locator('.scroll-reveal.reveal-ready:not(.reveal-visible)')
  for (let attempt = 0; attempt < 50 && await unrevealed.count() > 0; attempt += 1) {
    await unrevealed.first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(100)
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(650)
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  })
}

async function checkCarousel(page, browserName, viewport, route) {
  const showcase = page.locator('.hero-showcase')
  const count = await showcase.count()
  record(results, browserName, viewport, route, 'showcase-placement', count === Number(shouldHaveShowcase(route)),
    `present=${count > 0}, expected=${shouldHaveShowcase(route)}`)
  if (!count) return

  await showcase.scrollIntoViewIfNeeded()
  await page.waitForTimeout(100)
  const activeSlide = showcase.locator('.hero-showcase-slide.is-active')
  const before = await activeSlide.getAttribute('aria-label')
  const pauseButton = showcase.locator('.hero-showcase-toggle')
  const initialPauseLabel = await pauseButton.getAttribute('aria-label')
  record(results, browserName, viewport, route, 'pause-play-accessible-name',
    initialPauseLabel === 'Pause slideshow' && await pauseButton.getAttribute('aria-pressed') === 'false',
    `${initialPauseLabel}, pressed=${await pauseButton.getAttribute('aria-pressed')}`)

  await page.clock.fastForward(6100)
  const after = await activeSlide.getAttribute('aria-label')
  record(results, browserName, viewport, route, 'auto-rotation', before !== after, `${before} -> ${after} after 6.1s`)

  await showcase.hover()
  await page.waitForTimeout(100)
  const hoverBefore = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  await page.clock.fastForward(6100)
  const hoverAfter = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  record(results, browserName, viewport, route, 'hover-pause', hoverBefore === hoverAfter, `${hoverBefore} -> ${hoverAfter}`)

  const pausePressed = await pauseButton.getAttribute('aria-pressed')
  await pauseButton.click()
  await page.waitForTimeout(100)
  const pauseNow = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  await page.clock.fastForward(6100)
  const pauseLater = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  record(results, browserName, viewport, route, 'pause-control',
    pausePressed === 'false' && await pauseButton.getAttribute('aria-pressed') === 'true' && pauseNow === pauseLater,
    `${pauseNow} -> ${pauseLater}; pressed=${await pauseButton.getAttribute('aria-pressed')}`)

  const dots = showcase.locator('.hero-showcase-dots button')
  const dotCount = await dots.count()
  const dot = dots.nth(2)
  await dot.click()
  const dotActive = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  record(results, browserName, viewport, route, 'dot-control',
    dotCount === 6 && dotActive === '3 of 6' && await dot.getAttribute('aria-current') === 'true',
    `dots=${dotCount}, active=${dotActive}`)

  await pauseButton.click()
  const playToggled = await pauseButton.getAttribute('aria-label') === 'Pause slideshow'
    && await pauseButton.getAttribute('aria-pressed') === 'false'
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  })
  await page.mouse.move(viewport.width - 1, viewport.height - 1)
  await page.waitForTimeout(100)
  const resumedBefore = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  await page.clock.fastForward(6100)
  const resumedAfter = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  record(results, browserName, viewport, route, 'play-control', playToggled && resumedBefore !== resumedAfter,
    `${resumedBefore} -> ${resumedAfter}; label=${await pauseButton.getAttribute('aria-label')}`)

  const firstDot = dots.first()
  await firstDot.focus()
  const keyboardBefore = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  await page.keyboard.press('ArrowRight')
  const keyboardAfter = await showcase.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  record(results, browserName, viewport, route, 'keyboard-navigation',
    keyboardBefore !== keyboardAfter,
    `${keyboardBefore} -> ${keyboardAfter}`)
}

async function auditRoute(browserName, browser, viewports, route) {
  const context = await browser.newContext({
    viewport: viewports[0],
    colorScheme: 'dark',
    ignoreHTTPSErrors: true,
  })
  const page = await context.newPage()
  const consoleErrors = []
  const pageErrors = []
  const failedRequests = []
  const supersededImageRequests = []
  page.on('console', message => {
    if (message.type() !== 'error') return
    if (isNotFound(route) && /Failed to load resource:.*404/.test(message.text())) return
    consoleErrors.push(message.text())
  })
  page.on('pageerror', error => pageErrors.push(error.message))
  page.on('requestfailed', request => {
    const url = request.url()
    if (/google-analytics|googletagmanager|analytics\.google|static\.cloudflareinsights/.test(url)) return
    if (request.resourceType() === 'image' && request.failure()?.errorText === 'net::ERR_ABORTED') {
      // Responsive image candidates are canceled when the audit changes viewport size.
      supersededImageRequests.push(url)
      return
    }
    failedRequests.push(`${request.failure()?.errorText ?? 'failed'} ${url}`)
  })

  await page.clock.install()
  const expectedStatus = isNotFound(route) ? 404 : 200
  let response
  try {
    response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded', timeout: 45_000 })
  } catch (error) {
    console.error(`${browserName} ${route} navigation failed: ${error instanceof Error ? error.message : 'unknown error'}`)
  }
  if (response) {
    await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => {})
  }
  const status = response?.status() ?? 0
  await page.clock.runFor(1000)
  for (const viewport of viewports) {
    await page.setViewportSize(viewport)
    await exposeScrollReveals(page)
    await page.evaluate(() => document.fonts.ready)

    record(results, browserName, viewport, route, 'http-status', status === expectedStatus,
      `status ${status}, expected ${expectedStatus}`)

    const layout = await page.evaluate(() => {
      const selectorForElement = element => {
        const className = typeof element.className === 'string' ? element.className.trim() : ''
        return `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${className ? `.${className.replace(/\s+/g, '.')}` : ''}`
      }
      const h1 = document.querySelector('h1')
      const h1Rect = h1?.getBoundingClientRect()
      const h1Style = h1 ? getComputedStyle(h1) : null
      const hiddenElements = [...document.querySelectorAll('body *')]
        .filter(element => {
          if (element.getAttribute('aria-hidden') === 'true') return false
          if (element.closest('.hero-showcase-slide:not(.is-active)')) return false
          const style = getComputedStyle(element)
          return style.visibility === 'hidden' || Number(style.opacity) === 0
        })
        .map(selectorForElement)
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        fonts: {
          spaceGrotesk: document.fonts.check('700 16px "Space Grotesk"'),
          inter: document.fonts.check('16px "Inter"'),
          jetBrainsMono: document.fonts.check('16px "JetBrains Mono"'),
        },
        h1Visible: Boolean(h1Rect && h1Style && h1Rect.width > 0 && h1Rect.height > 0
          && h1Rect.top >= 0 && h1Rect.bottom <= window.innerHeight
          && h1Style.visibility !== 'hidden' && Number(h1Style.opacity) > 0),
        hiddenElements,
      }
    })
    record(results, browserName, viewport, route, 'horizontal-overflow',
      layout.scrollWidth <= layout.clientWidth, `${layout.scrollWidth}/${layout.clientWidth}`)
    record(results, browserName, viewport, route, 'fonts', Object.values(layout.fonts).every(Boolean),
      JSON.stringify(layout.fonts))
    record(results, browserName, viewport, route, 'first-screen-h1', layout.h1Visible,
      layout.h1Visible ? 'visible within the first screen' : 'missing or not fully visible within the first screen')
    record(results, browserName, viewport, route, 'visible-opacity', layout.hiddenElements.length === 0,
      layout.hiddenElements.join(', ') || 'none')

    if (viewport.width <= 768) {
      const smallTargets = await page.evaluate(() => {
        const selectorForElement = element => {
          const className = typeof element.className === 'string' ? element.className.trim() : ''
          return `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${className ? `.${className.replace(/\s+/g, '.')}` : ''}`
        }
        return [...document.querySelectorAll(
          '.hero-showcase a, .hero-showcase button, .nav-wrap a, .nav-wrap button, .mobile-menu a, .mobile-menu button, .project-form button, .footer a, .footer button',
        )].filter(element => {
          const rect = element.getBoundingClientRect()
          const style = getComputedStyle(element)
          return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden'
            && !element.closest('[inert], [aria-hidden="true"]')
            && (rect.width < 44 || rect.height < 44)
        }).map(selectorForElement)
      })
      record(results, browserName, viewport, route, 'tap-targets', smallTargets.length === 0,
        smallTargets.join(', ') || 'all visible targets are at least 44x44px')
    }

    const overlaps = await page.evaluate(() => {
      const selectorForElement = element => {
        const className = typeof element.className === 'string' ? element.className.trim() : ''
        return `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${className ? `.${className.replace(/\s+/g, '.')}` : ''}`
      }
      const visible = selector => [...document.querySelectorAll(selector)].filter(element => {
        const rect = element.getBoundingClientRect()
        const style = getComputedStyle(element)
        return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && Number(style.opacity) > 0
      })
      const targets = [
        ...visible('.hero-actions .button, .landing-actions .button, .audit-hero .button, .final-cta .button'),
        ...visible('.mobile-sticky-bar'),
        ...visible('.consent-banner'),
      ]
      const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
      const pairs = []
      for (let i = 0; i < targets.length; i += 1) {
        for (let j = i + 1; j < targets.length; j += 1) {
          if (overlap(targets[i].getBoundingClientRect(), targets[j].getBoundingClientRect())) {
            pairs.push(`${selectorForElement(targets[i])} / ${selectorForElement(targets[j])}`)
          }
        }
      }
      return pairs
    })
    record(results, browserName, viewport, route, 'contact-overlap', overlaps.length === 0,
      overlaps.join(', ') || 'no consent/sticky/CTA overlaps')

    await checkCarousel(page, browserName, viewport, route)

    if (browserName === 'chromium' && (viewport.width === 390 || viewport.width === 1440)) {
      const axe = await new AxeBuilder({ page }).analyze()
      const violations = axe.violations.filter(item => ['serious', 'critical'].includes(item.impact ?? ''))
      record(results, browserName, viewport, route, 'axe-serious-critical', violations.length === 0,
        violations.map(item => `${item.id} (${item.impact}): ${item.nodes.map(node => node.target.join(' ')).join(', ')}`)
          .join(' | ') || 'none')

      await page.evaluate(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
      })
      await page.waitForTimeout(650)
      const screenshotPath = join(outputDir, 'screenshots', `${route === '/' ? 'home' : route.slice(1).replaceAll('/', '--')}-${viewport.width}.png`)
      await page.screenshot({ path: screenshotPath, fullPage: true })
      screenshotFiles.push(screenshotPath)
    }

    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {})
    record(results, browserName, viewport, route, 'console-errors', consoleErrors.length === 0,
      consoleErrors.join(' | ') || 'none')
    record(results, browserName, viewport, route, 'page-errors', pageErrors.length === 0,
      pageErrors.join(' | ') || 'none')
    record(results, browserName, viewport, route, 'failed-network', failedRequests.length === 0,
      failedRequests.join(' | ') || `none; ${supersededImageRequests.length} superseded responsive image requests`)
  }
  await context.close()
}

async function runBrowser(browserInfo) {
  let browser
  try {
    browser = await browserInfo.type.launch({ headless: true })
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'browser launch failed'
    console.error(`${browserInfo.name} unavailable: ${detail}`)
    for (const viewport of browserInfo.viewports) {
      for (const route of routes) {
        record(results, browserInfo.name, viewport, route, 'browser-launch', false, detail)
      }
    }
    return
  }

  const concurrency = 4
  console.log(`Auditing ${browserInfo.name} across ${browserInfo.viewports.length} viewports`)
  for (let offset = 0; offset < routes.length; offset += concurrency) {
    await Promise.all(routes.slice(offset, offset + concurrency).map(route =>
      auditRoute(browserInfo.name, browser, browserInfo.viewports, route).catch(error => {
        for (const viewport of browserInfo.viewports) {
          record(results, browserInfo.name, viewport, route, 'audit-error', false,
            error instanceof Error ? error.message : 'unknown audit error')
        }
      }),
    ))
  }
  await browser.close()
}

async function runExtraContexts() {
  const browser = await chromium.launch({ headless: true })
  const reduced = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    ignoreHTTPSErrors: true,
  })
  const reducedPage = await reduced.newPage()
  await reducedPage.clock.install()
  await reducedPage.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
  await reducedPage.clock.runFor(1000)
  const reducedBefore = await reducedPage.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  const infiniteAnimations = await reducedPage.evaluate(() =>
    document.getAnimations().filter(animation => animation.effect?.getTiming().iterations === Infinity).length,
  )
  await reducedPage.clock.fastForward(6100)
  const reducedAfter = await reducedPage.locator('.hero-showcase-slide.is-active').getAttribute('aria-label')
  record(results, 'chromium', { width: 1440, height: 900 }, '/', 'reduced-motion',
    reducedBefore === reducedAfter && infiniteAnimations === 0,
    `${reducedBefore} -> ${reducedAfter}; infinite animations=${infiniteAnimations}`)
  await reduced.close()

  const noJs = await browser.newContext({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
    ignoreHTTPSErrors: true,
  })
  const noJsPage = await noJs.newPage()
  await noJsPage.goto(`${baseUrl}/`, { waitUntil: 'load' })
  const noJsState = await noJsPage.evaluate(() => {
    const selectorForElement = element => {
      const className = typeof element.className === 'string' ? element.className.trim() : ''
      return `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${className ? `.${className.replace(/\s+/g, '.')}` : ''}`
    }
    const visible = element => {
      const rect = element.getBoundingClientRect()
      const style = getComputedStyle(element)
      return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
        && style.visibility !== 'hidden' && Number(style.opacity) > 0
    }
    const h1 = document.querySelector('h1')
    const mainText = document.querySelector('.hero-lede')
    const navLinks = [...document.querySelectorAll('.nav-wrap a, .noscript-mobile-nav a')].filter(visible)
    const firstSlide = document.querySelector('.hero-showcase-slide.is-active')
    const hidden = [...document.querySelectorAll('body *')]
      .filter(element => {
        if (element.getAttribute('aria-hidden') === 'true') return false
        if (element.closest('.hero-showcase-slide:not(.is-active)')) return false
        const style = getComputedStyle(element)
        return style.visibility === 'hidden' || Number(style.opacity) === 0
      }).map(selectorForElement)
    return {
      h1: Boolean(h1 && visible(h1)),
      mainText: Boolean(mainText && mainText.textContent?.trim() && visible(mainText)),
      navLinks: navLinks.length,
      firstSlide: Boolean(firstSlide && firstSlide.querySelector('a[href]')),
      hidden,
    }
  })
  await noJsPage.locator('.hero-showcase-slide.is-active').scrollIntoViewIfNeeded()
  const firstSlideVisible = await noJsPage.locator('.hero-showcase-slide.is-active').evaluate(element => {
    const rect = element.getBoundingClientRect()
    const style = getComputedStyle(element)
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
      && style.visibility !== 'hidden' && Number(style.opacity) > 0
      && Boolean(element.querySelector('a[href]'))
  })
  record(results, 'chromium', { width: 390, height: 844 }, '/', 'javascript-disabled',
    noJsState.h1 && noJsState.mainText && noJsState.navLinks > 0
      && noJsState.firstSlide && firstSlideVisible && noJsState.hidden.length === 0,
    JSON.stringify({ ...noJsState, firstSlideVisible }))
  await noJs.close()

  for (const route of routes) {
    for (const colorScheme of ['dark', 'light']) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        colorScheme,
        ignoreHTTPSErrors: true,
      })
      const page = await context.newPage()
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' })
      await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {})
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
      const axe = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()
      const contrastFailures = axe.violations.flatMap(item =>
        item.nodes.map(node => node.target.join(' ')),
      )
      record(results, 'chromium', { width: 390, height: 844 }, route, `color-scheme-${colorScheme}`,
        !overflow && contrastFailures.length === 0,
        `${overflow ? 'overflow; ' : ''}contrast=${contrastFailures.join(', ') || 'none'}`)
      await context.close()
    }
  }
  await browser.close()
}

await mkdir(join(outputDir, 'screenshots'), { recursive: true })
for (const browserInfo of browsers) await runBrowser(browserInfo)
await runExtraContexts()

const failures = results.filter(result => !result.passed)
const routeViewportSummary = new Map()
for (const result of results) {
  if (result.check === 'reduced-motion' || result.check === 'javascript-disabled'
    || result.check.startsWith('color-scheme-')) continue
  const key = `${result.route} | ${result.browser} | ${result.viewport}`
  const summary = routeViewportSummary.get(key) ?? { route: result.route, browser: result.browser, viewport: result.viewport, passed: 0, failed: 0 }
  summary[result.passed ? 'passed' : 'failed'] += 1
  routeViewportSummary.set(key, summary)
}
const summary = {
  routes: routes.length,
  checks: results.length,
  passed: results.length - failures.length,
  failed: failures.length,
  routeViewportSummary: [...routeViewportSummary.values()],
  failures,
  screenshots: [...new Set(screenshotFiles)].sort(),
}
await writeFile(join(outputDir, 'results.json'), `${JSON.stringify(summary, null, 2)}\n`)
console.log(`UI audit: ${summary.passed}/${summary.checks} passed; ${summary.failed} failed across ${summary.routes} routes`)
console.log('Route/browser/viewport PASS/FAIL counts:')
console.table(summary.routeViewportSummary)
console.log(`Screenshots: ${summary.screenshots.length}`)
for (const file of summary.screenshots) console.log(file)
if (failures.length) {
  console.log('Failures:')
  for (const failure of failures) {
    console.log(`${failure.browser} ${failure.viewport} ${failure.route} ${failure.check}: ${failure.detail}`)
  }
}
process.exitCode = failures.length ? 1 : 0
