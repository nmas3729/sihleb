import { writeFile } from 'node:fs/promises'
import { leadStore } from '../lib/lead-store.ts'

const fields = [
  'id',
  'createdAt',
  'submissionType',
  'name',
  'email',
  'phone',
  'service',
  'message',
  'website',
  'budget',
  'package',
  'auditUrl',
  'auditScores',
  'verificationStatus',
  'status',
]

function csvCell(value) {
  const text = value === undefined || value === null ? '' : String(value)
  return `"${text.replaceAll('"', '""')}"`
}

async function main() {
  const ids = await leadStore.listIds()
  const leads = (await Promise.all(ids.map(id => leadStore.get(id)))).filter(Boolean)
  const rows = [
    fields.join(','),
    ...leads.map(lead => fields.map(field => csvCell(lead[field])).join(',')),
  ]

  await writeFile('leads.csv', `${rows.join('\n')}\n`, 'utf8')
  console.log(`Exported ${leads.length} leads to leads.csv`)
}

main().catch(error => {
  console.error(JSON.stringify({
    event: 'lead_export_failed',
    error: error instanceof Error ? error.name : 'UnknownError',
  }))
  process.exitCode = 1
})
