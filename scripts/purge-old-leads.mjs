import { pathToFileURL } from 'node:url'
import { leadStore } from '../lib/lead-store.ts'

export async function purgeOldLeads({
  store,
  months,
  now = new Date(),
  confirm = false,
}) {
  const cutoff = new Date(now)
  cutoff.setUTCMonth(cutoff.getUTCMonth() - months)
  const cutoffTimestamp = cutoff.getTime()
  const entries = await store.listEntries()
  const eligibleIds = entries
    .filter(entry => entry.score < cutoffTimestamp)
    .map(entry => entry.id)

  if (confirm) {
    await Promise.all(eligibleIds.map(id => store.delete(id)))
  }

  return {
    eligible: eligibleIds.length,
    deleted: confirm ? eligibleIds.length : 0,
  }
}

async function main() {
  const confirm = process.argv.includes('--confirm')
  const parsedMonths = Number.parseInt(process.env.LEAD_RETENTION_MONTHS || '24', 10)
  const months = Number.isFinite(parsedMonths) && parsedMonths > 0 ? parsedMonths : 24
  const result = await purgeOldLeads({ store: leadStore, months, confirm })
  console.log(`Retention purge: ${result.eligible} eligible, ${result.deleted} deleted (${confirm ? 'confirmed' : 'dry run'})`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(JSON.stringify({
      event: 'lead_purge_failed',
      error: error instanceof Error ? error.name : 'UnknownError',
    }))
    process.exitCode = 1
  })
}
