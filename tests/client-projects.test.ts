import assert from 'node:assert/strict'
import test from 'node:test'

import { getPublishedCaseStudyBySlug } from '../lib/case-studies.ts'
import { clientProjects } from '../lib/client-projects.ts'

test('public client portfolio features its lead projects first', () => {
  assert.deepEqual(
    clientProjects.map(project => project.name),
    [
      'Travel Class SA',
      'Eclipse Power Energy',
      'Armstrong SVT',
      'Siko Mining Services',
      'Lolly Beauty Bar',
      'NMAS Innovations',
    ],
  )
  assert.equal(clientProjects.find(project => project.name === 'Siko Mining Services')?.industry, 'Mining services')
})

test('Siko is publicly identified as a client without publishing its case study', () => {
  const project = clientProjects.find(candidate => candidate.name === 'Siko Mining Services')
  assert.ok(project)
  assert.equal(project.industry, 'Mining services')
  assert.equal(project.url, 'https://sikomining.co.za')
  assert.equal(project.detail, 'Website introducing Siko Mining Services and its support for the junior mining sector.')
  assert.equal(getPublishedCaseStudyBySlug('siko-mining-services'), undefined)
})

test('Eclipse and Lolly have the verified live links, services and booking descriptions', () => {
  const eclipse = clientProjects.find(project => project.name === 'Eclipse Power Energy')
  const lolly = clientProjects.find(project => project.name === 'Lolly Beauty Bar')

  assert.equal(eclipse?.url, 'https://eclipsepower.co.za')
  assert.equal(eclipse?.detail, 'Solar and battery product website with a free quote request form.')
  assert.deepEqual(eclipse?.services, ['Web design', 'Quote form', 'Hosting'])
  assert.equal(lolly?.url, 'https://lollybeautybar.co.za')
  assert.equal(lolly?.detail, 'Nail studio website where customers book appointments via WhatsApp.')
  assert.deepEqual(lolly?.services, ['Web design', 'WhatsApp booking', 'Hosting'])
})

test('NMAS is identified as the parent company and links to its official website', () => {
  const project = clientProjects[5]
  assert.equal(project.name, 'NMAS Innovations')
  assert.equal(project.industry, 'Parent company / Technology partner')
  assert.equal(project.url, 'https://nmas.co.za')
  assert.equal(project.detail, 'Website presenting the company’s ICT solutions and technology brands.')
})

test('Armstrong SVT remains in the public client portfolio', () => {
  assert.equal(clientProjects.some(project => project.name === 'Armstrong SVT'), true)
})

test('all listed projects are hosted by SihleB and include hosting in their services', () => {
  assert.equal(clientProjects.length, 6)
  for (const project of clientProjects) {
    assert.equal(project.hostedBySihleB, true, `${project.name} should be hosted by SihleB`)
    assert.ok(project.services?.includes('Hosting'), `${project.name} should include Hosting`)
  }
})
