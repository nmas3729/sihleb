import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { HeroDeviceVisual } from '../components/home/HeroDeviceVisual.tsx'
import { ScrollReveal } from '../components/ScrollReveal.tsx'

test('reveal content is visible by default and hidden only after observer adds a class', () => {
  const source = readFileSync('components/ScrollReveal.tsx', 'utf8')
  const html = renderToStaticMarkup(createElement(ScrollReveal, null, 'Visible content'))

  assert.match(html, /Visible content/)
  assert.doesNotMatch(html, /reveal-ready/)
  assert.match(source, /classList\.add\('reveal-ready'\)/)
  assert.match(source, /classList\.add\('reveal-visible'\)/)
  assert.match(source, /IntersectionObserver/)
})

test('hero device images have alt text and explicit dimensions', () => {
  const html = renderToStaticMarkup(createElement(HeroDeviceVisual))
  assert.match(html, /alt="Travel Class SA website homepage shown in a desktop browser"/)
  assert.match(html, /alt="Travel Class SA website homepage shown on a mobile phone"/)
  assert.match(html, /width="1440"/)
  assert.match(html, /height="900"/)
  assert.match(html, /width="390"/)
  assert.match(html, /height="844"/)
})

test('fonts use next/font and CSS contains no external font URLs', () => {
  const layout = readFileSync('app/layout.tsx', 'utf8')
  const css = readFileSync('app/globals.css', 'utf8')
  assert.match(layout, /from 'next\/font\/google'/)
  assert.match(layout, /Space_Grotesk/)
  assert.match(layout, /JetBrains_Mono/)
  assert.match(layout, /Inter/)
  assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com|@import\s+url/)
  assert.doesNotMatch(layout, /fonts\.googleapis\.com|fonts\.gstatic\.com/)
})

test('prefers-reduced-motion disables new animations', () => {
  const css = readFileSync('app/globals.css', 'utf8')
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*animation:none!important/)
  assert.match(css, /\.message-sent-circle,.message-sent-check/)
})

test('visual refresh adds no package dependency', () => {
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8')) as {
    dependencies: Record<string, string>
    devDependencies: Record<string, string>
  }
  assert.deepEqual(
    Object.keys(packageJson.dependencies).sort(),
    [
      '@base-ui/react',
      '@mdx-js/loader',
      '@mdx-js/react',
      '@next/mdx',
      '@upstash/ratelimit',
      '@upstash/redis',
      'class-variance-authority',
      'clsx',
      'gray-matter',
      'lucide-react',
      'next',
      'react',
      'react-dom',
      'remark-frontmatter',
      'remark-gfm',
      'remark-mdx-frontmatter',
      'resend',
      'tailwind-merge',
      'tw-animate-css',
    ],
  )
  assert.deepEqual(
    Object.keys(packageJson.devDependencies).sort(),
    [
      '@tailwindcss/postcss',
      '@types/mdx',
      '@types/node',
      '@types/react',
      '@types/react-dom',
      'eslint',
      'eslint-config-next',
      'postcss',
      'shadcn',
      'tailwindcss',
      'tsx',
      'typescript',
    ],
  )
})
