import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { ClientProjectList } from '../components/home/ClientProjectList.tsx'
import { clientProjects, type ClientProject } from '../lib/client-projects.ts'

const projectWithoutImages: ClientProject = {
  name: 'Example Project',
  industry: 'Professional services',
  url: 'https://example.com',
  detail: 'A project description.',
}

function renderProjects(projects: readonly ClientProject[]) {
  return renderToStaticMarkup(createElement(ClientProjectList, { projects }))
}

test('portfolio shows a clean fallback when a project has no image', () => {
  const markup = renderProjects([projectWithoutImages])

  assert.match(markup, /client-project-image-fallback/)
  assert.match(markup, /Example Project/)
  assert.doesNotMatch(markup, /<img\b/)
})

test('portfolio omits outcomes when no verified outcome is provided', () => {
  const markup = renderProjects([projectWithoutImages])

  assert.doesNotMatch(markup, /client-project-outcome/)
})

test('external portfolio links open safely in a new tab', () => {
  const markup = renderProjects([projectWithoutImages])
  const links = markup.match(/<a\b[^>]*href="https:\/\/[^"]*"[^>]*>/g) ?? []

  assert.equal(links.length, 1)
  assert.match(links[0], /target="_blank"/)
  assert.match(links[0], /rel="noopener noreferrer"/)
})

test('hosting badge renders for every hosted project and is omitted when false', () => {
  const hostedMarkup = renderProjects(clientProjects)
  assert.equal((hostedMarkup.match(/Hosted by SihleB/g) ?? []).length, 6)

  const falseMarkup = renderProjects([{ ...projectWithoutImages, hostedBySihleB: false }])
  assert.doesNotMatch(falseMarkup, /Hosted by SihleB/)

  const absentMarkup = renderProjects([projectWithoutImages])
  assert.doesNotMatch(absentMarkup, /Hosted by SihleB/)
})

test('portfolio intro and hosting link contain the approved copy', () => {
  const source = readFileSync('app/page.tsx', 'utf8')
  assert.match(source, /Every website listed here is hosted and supported by SihleB Digital Studio\./)
  assert.match(source, /href="\/website-hosting-south-africa">See how our hosting works/)
})

test('portfolio cards contain no numeric uptime or performance claims', () => {
  const markup = renderProjects(clientProjects)
  assert.doesNotMatch(markup, /\b\d+(?:\.\d+)?%?\s*(?:uptime|performance|response time)\b/i)
})
