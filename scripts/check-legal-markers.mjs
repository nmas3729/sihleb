import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const roots = ['app', 'components', 'lib']
const marker = '[PENDING'
let found = false

async function scan(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  for (const entry of entries) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      await scan(path)
      continue
    }
    if (!/\.(?:js|jsx|ts|tsx|md|mdx)$/.test(entry.name)) continue

    const source = await readFile(path, 'utf8')
    const lines = source.split(/\r?\n/)
    for (let index = 0; index < lines.length; index += 1) {
      if (lines[index].includes(marker)) {
        console.error(`${path}:${index + 1}`)
        found = true
      }
    }
  }
}

for (const root of roots) await scan(root)
if (found) process.exitCode = 1
