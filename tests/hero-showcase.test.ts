import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { HeroShowcase } from '../components/HeroShowcase.tsx'
import { heroShowcaseSlides } from '../lib/hero-showcase.ts'

test('showcase slide order and project data are complete', () => {
  assert.deepEqual(
    heroShowcaseSlides.map(slide => slide.name),
    [
      'Travel Class SA',
      'Eclipse Power Energy',
      'Lolly Beauty Bar',
      'Armstrong SVT',
      'Siko Mining Services',
      'NMAS Innovations',
    ],
  )
  assert.equal(heroShowcaseSlides[0].promoLabel, 'Featured project')
  assert.equal(heroShowcaseSlides.length, 6)
  assert.doesNotMatch(JSON.stringify(heroShowcaseSlides), /\bfree\b/i)
})

test('every slide has descriptive alt text and explicit image dimensions', () => {
  const html = renderToStaticMarkup(createElement(HeroShowcase, { variant: 'full' }))
  const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map(([image]) => image)
  assert.equal((html.match(/aria-roledescription="slide"/g) ?? []).length, 6)
  assert.equal(imageTags.length, 12)
  assert.equal((html.match(/\binert=""/g) ?? []).length, 5)
  for (const image of imageTags) {
    assert.match(image, /\balt="[^"]+"/)
    assert.match(image, /\bwidth="\d+"/)
    assert.match(image, /\bheight="\d+"/)
  }
  assert.match(html, /alt="Travel Class SA website homepage displayed on desktop"/)
  assert.match(html, /alt="NMAS Innovations website homepage shown on mobile"/)
  assert.equal((html.match(/width="1440"/g) ?? []).length, 6)
  assert.equal((html.match(/height="900"/g) ?? []).length, 6)
  assert.equal((html.match(/width="390"/g) ?? []).length, 6)
  assert.equal((html.match(/height="844"/g) ?? []).length, 6)
})

test('only the first full homepage image has priority and compact images stay lazy', () => {
  const full = renderToStaticMarkup(createElement(HeroShowcase, { variant: 'full' }))
  const compact = renderToStaticMarkup(createElement(HeroShowcase, { variant: 'compact' }))
  const source = readFileSync('components/HeroShowcase.tsx', 'utf8')
  const fullImages = [...full.matchAll(/<img\b[^>]*>/g)].map(([image]) => image)
  const compactImages = [...compact.matchAll(/<img\b[^>]*>/g)].map(([image]) => image)

  assert.match(source, /preload=\{variant === 'full' && index === 0\}/)
  assert.match(source, /fetchPriority=\{variant === 'full' && index === 0 \? 'high' : undefined\}/)
  assert.equal((full.match(/<link rel="preload" as="image"/g) ?? []).length, 1)
  assert.equal((compact.match(/<link rel="preload" as="image"/g) ?? []).length, 0)
  assert.equal(fullImages.filter(image => /fetchPriority="high"/.test(image)).length, 1)
  assert.equal(compactImages.filter(image => /fetchPriority="high"/.test(image)).length, 0)
  assert.equal((full.match(/loading="lazy"/g) ?? []).length, 11)
  assert.doesNotMatch(source, /preload=\{[^}]*compact/)
  assert.equal((compact.match(/loading="lazy"/g) ?? []).length, 12)
})

test('controls have accessible names and 44px targets', () => {
  const html = renderToStaticMarkup(createElement(HeroShowcase, { variant: 'full' }))
  assert.match(html, /aria-label="Pause slideshow"/)
  assert.match(html, /aria-pressed="false"/)
  assert.equal((html.match(/aria-label="Show [^"]+"/g) ?? []).length, 6)
  assert.match(html, /aria-label="Previous project"/)
  assert.match(html, /aria-label="Next project"/)
  assert.match(html, /target="_blank" rel="noopener noreferrer">View live site/)

  const css = readFileSync('app/globals.css', 'utf8')
  assert.match(css, /\.hero-showcase-toggle,.hero-showcase-arrow,.hero-showcase-dots button \{[^}]*min-width:44px[^}]*min-height:44px/)
})

test('reduced motion disables carousel rotation and first slide remains visible without JavaScript', () => {
  const component = readFileSync('components/HeroShowcase.tsx', 'utf8')
  const data = readFileSync('lib/hero-showcase.ts', 'utf8')
  const css = readFileSync('app/globals.css', 'utf8')
  const html = renderToStaticMarkup(createElement(HeroShowcase, { variant: 'full' }))

  assert.match(component, /prefers-reduced-motion/)
  assert.doesNotMatch(component, /\bfree\b/i)
  assert.doesNotMatch(data, /\bfree\b/i)
  assert.match(component, /if \(paused\) return/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(css, /\.hero-showcase-slide \{ transition:none!important;/)
  assert.match(html, /hero-showcase-slide is-active/)
  assert.match(html, /View live site/)
})

test('location disclaimer is opt-in and legal pages do not mount the showcase', () => {
  const withDisclaimer = renderToStaticMarkup(createElement(HeroShowcase, {
    variant: 'compact',
    locationDisclaimer: 'Johannesburg',
  }))
  assert.match(withDisclaimer, /They are not represented as clients based in Johannesburg\./)

  const noDisclaimer = renderToStaticMarkup(createElement(HeroShowcase, { variant: 'compact' }))
  assert.doesNotMatch(noDisclaimer, /They are not represented as clients based in/)
  assert.match(
    readFileSync('components/home/LocationLandingPage.tsx', 'utf8'),
    /<HeroShowcase variant="compact" locationDisclaimer=\{page\.location\} \/>/,
  )

  for (const page of [
    'app/privacy-policy/page.tsx',
    'app/terms/page.tsx',
    'app/cookie-policy/page.tsx',
  ]) {
    assert.doesNotMatch(readFileSync(page, 'utf8'), /HeroShowcase/)
  }
})

test('temporary audit tooling is not added as a project dependency', () => {
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8')) as {
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
  }
  const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies }

  for (const name of ['playwright', '@axe-core/playwright', 'lighthouse']) {
    assert.equal(dependencies[name], undefined)
  }
})
