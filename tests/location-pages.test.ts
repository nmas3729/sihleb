import assert from 'node:assert/strict'
import test from 'node:test'

import { getIndexableLocationPageSlugs, getLocationPageRobots, getLocationPageSlugs, isLocationPageIndexable, locationPages, NOINDEX_LOCATION_SLUGS, type LocationPage } from '../lib/location-pages.ts'
import { clientProjects } from '../lib/client-projects.ts'

const expectedLocationSlugs = [
  'web-design-south-africa',
  'web-design-ekurhuleni',
  'web-design-johannesburg',
  'web-design-pretoria',
  'web-design-benoni',
  'web-design-boksburg',
  'web-design-kempton-park',
  'web-design-germiston',
  'web-design-springs',
  'web-design-brakpan',
  'web-design-edenvale',
  'web-design-bedfordview',
  'web-design-cape-town',
  'web-design-durban',
  'web-design-gqeberha',
  'web-design-bloemfontein',
] as const

test('location pages provide unique metadata and useful local content', () => {
  const slugs = getLocationPageSlugs()
  assert.deepEqual(slugs, expectedLocationSlugs)
  assert.equal(new Set(slugs).size, slugs.length)

  const titles = new Set<string>()
  const descriptions = new Set<string>()
  const headings = new Set<string>()
  const localGuidance = new Set<string>()
  const pagesBySlug: Record<string, LocationPage> = locationPages

  for (const [slug, page] of Object.entries(pagesBySlug)) {
    assert.ok(page.title.length > 20, `${slug} should have a useful title`)
    assert.ok(page.description.length > 70 && page.description.length <= 160, `${slug} description should be unique and concise`)
    assert.ok(page.heading.toLowerCase().includes(page.location.split(' / ')[0].toLowerCase()), `${slug} heading should identify its location`)
    assert.ok(page.intro.length > 100, `${slug} should have a useful introduction`)
    assert.ok(page.localPlanning.length > 120, `${slug} should include meaningful local planning guidance`)
    assert.ok(page.planningPoints.length >= 3, `${slug} should include local planning points`)
    assert.ok(page.faqs.length >= 3, `${slug} should include location-specific FAQs`)
    assert.ok(page.projectNames.length > 0, `${slug} should reference portfolio work`)
    assert.ok(page.projectNames.every(name => clientProjects.some(project => project.name === name)), `${slug} should only reference existing portfolio projects`)
    assert.ok(page.relatedSlugs.every(relatedSlug => relatedSlug in locationPages), `${slug} related locations should use location routes`)
    assert.ok(!page.parentSlug || page.parentSlug in locationPages, `${slug} should have a valid parent route`)
    assert.equal(titles.has(page.title), false, `${slug} should have a unique SEO title`)
    assert.equal(descriptions.has(page.description), false, `${slug} should have a unique meta description`)
    assert.equal(headings.has(page.heading), false, `${slug} should have a unique H1`)
    assert.equal(localGuidance.has(page.localPlanning), false, `${slug} should have distinct local planning content`)
    titles.add(page.title)
    descriptions.add(page.description)
    headings.add(page.heading)
    localGuidance.add(page.localPlanning)
  }

  assert.equal(
    getLocationPageSlugs().filter(slug => pagesBySlug[slug].parentSlug === 'web-design-ekurhuleni').length,
    8,
    'Ekurhuleni should link to its eight city landing pages',
  )
})

test('selected Ekurhuleni suburb pages are noindex and omitted from the sitemap', () => {
  const indexedSlugs = new Set(getIndexableLocationPageSlugs())

  assert.equal(NOINDEX_LOCATION_SLUGS.length, 8)
  for (const slug of NOINDEX_LOCATION_SLUGS) {
    assert.deepEqual(getLocationPageRobots(slug), { index: false, follow: true })
    assert.equal(isLocationPageIndexable(slug), false)
    assert.equal(indexedSlugs.has(slug), false)
  }

  for (const slug of ['web-design-ekurhuleni', 'web-design-johannesburg', 'web-design-pretoria', 'web-design-cape-town'] as const) {
    assert.deepEqual(getLocationPageRobots(slug), { index: true, follow: true })
    assert.equal(indexedSlugs.has(slug), true)
  }
})
