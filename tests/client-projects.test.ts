import assert from 'node:assert/strict'
import test from 'node:test'

import { getPublishedCaseStudyBySlug } from '../lib/case-studies.ts'
import { clientProjects } from '../lib/client-projects.ts'

test('public client portfolio has all six projects in the approved order', () => {
  assert.deepEqual(
    clientProjects.map(project => project.name),
    [
      'Travel Class SA',
      'Siko Mining Services',
      'Eclipse Power Energy',
      'Armstrong SVT',
      'Lolly Beauty Bar',
      'NMAS Innovations',
    ],
  )
  assert.equal(clientProjects[1].industry, 'Mining services')
})

test('Siko is publicly identified as a client without publishing its case study', () => {
  assert.deepEqual(
    clientProjects.find(project => project.name === 'Siko Mining Services'),
    {
      name: 'Siko Mining Services',
      industry: 'Mining services',
      url: 'https://sikomining.co.za',
      detail: 'Website introducing Siko Mining Services and its support for the junior mining sector.',
    },
  )
  assert.equal(getPublishedCaseStudyBySlug('siko-mining-services'), undefined)
})

test('NMAS is identified as the parent company and links to its official website', () => {
  assert.deepEqual(clientProjects[5], {
    name: 'NMAS Innovations',
    industry: 'Parent company / Technology partner',
    url: 'https://nmas.co.za',
    detail: 'Website presenting the company’s ICT solutions and technology brands.',
  })
})

test('Armstrong SVT remains in the public client portfolio', () => {
  assert.equal(clientProjects.some(project => project.name === 'Armstrong SVT'), true)
})
