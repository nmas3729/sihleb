import assert from 'node:assert/strict'
import test from 'node:test'

import { purgeOldLeads } from '../scripts/purge-old-leads.mjs'

test('purge dry run reports eligible leads without deleting anything', async () => {
  const deletedIds: string[] = []
  const now = new Date('2026-12-12T00:00:00.000Z')
  const store = {
    async listEntries() {
      return [
        { id: 'old-lead', score: Date.parse('2024-01-01T00:00:00.000Z') },
        { id: 'recent-lead', score: Date.parse('2026-11-01T00:00:00.000Z') },
      ]
    },
    async delete(id: string) {
      deletedIds.push(id)
    },
  }

  const result = await purgeOldLeads({ store, months: 24, now })

  assert.deepEqual(result, { eligible: 1, deleted: 0 })
  assert.deepEqual(deletedIds, [])
})
