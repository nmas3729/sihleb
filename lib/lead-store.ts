import { getEnquiryRedis } from './rate-limit.ts'

export type LeadSubmissionType = 'standard' | 'express' | 'audit'
export type LeadStatus = 'received' | 'notified' | 'notify_failed'
export type LeadVerificationStatus = 'verified' | 'unverified'

export type AuditScores = {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
  opportunities: Array<{ title: string; estimatedSavingsMs: number }>
  lcpMs: number
  cls: number
  totalBlockingTimeMs: number
}

export type LeadRecord = {
  id: string
  createdAt: string
  submissionType: LeadSubmissionType
  name: string
  email: string
  phone?: string
  service: string
  message: string
  website?: string
  budget?: string
  package?: string
  auditUrl?: string
  auditScores?: AuditScores
  verificationStatus?: LeadVerificationStatus
  status: LeadStatus
}

export type LeadStore = {
  save(lead: LeadRecord): Promise<void>
  updateStatus(id: string, status: LeadStatus): Promise<void>
  updateAuditResult(id: string, auditUrl: string, auditScores: AuditScores): Promise<void>
  get(id: string): Promise<LeadRecord | null>
  listIds(): Promise<string[]>
  listEntries(): Promise<Array<{ id: string; score: number }>>
  delete(id: string): Promise<void>
}

function leadKey(id: string) {
  return `lead:${id}`
}

function optional(value: string | undefined) {
  return value ? value : undefined
}

function toLeadRecord(value: Record<string, unknown>): LeadRecord | null {
  if (
    typeof value.id !== 'string' ||
    typeof value.createdAt !== 'string' ||
    (value.submissionType !== 'standard' && value.submissionType !== 'express' && value.submissionType !== 'audit') ||
    typeof value.name !== 'string' ||
    typeof value.email !== 'string' ||
    typeof value.service !== 'string' ||
    typeof value.message !== 'string' ||
    (value.status !== 'received' && value.status !== 'notified' && value.status !== 'notify_failed')
  ) {
    return null
  }

  return {
    id: value.id,
    createdAt: value.createdAt,
    submissionType: value.submissionType,
    name: value.name,
    email: value.email,
    phone: typeof value.phone === 'string' ? optional(value.phone) : undefined,
    service: value.service,
    message: value.message,
    website: typeof value.website === 'string' ? optional(value.website) : undefined,
    budget: typeof value.budget === 'string' ? optional(value.budget) : undefined,
    package: typeof value.package === 'string' ? optional(value.package) : undefined,
    auditUrl: typeof value.auditUrl === 'string' ? optional(value.auditUrl) : undefined,
    auditScores: typeof value.auditScores === 'string'
      ? parseAuditScores(value.auditScores)
      : undefined,
    verificationStatus:
      value.verificationStatus === 'verified' || value.verificationStatus === 'unverified'
        ? value.verificationStatus
        : undefined,
    status: value.status,
  }

  function parseAuditScores(value: string): AuditScores | undefined {
    try {
      const parsed = JSON.parse(value) as Partial<AuditScores>
      if (
        typeof parsed.performance !== 'number' ||
        typeof parsed.accessibility !== 'number' ||
        typeof parsed.bestPractices !== 'number' ||
        typeof parsed.seo !== 'number' ||
        !Array.isArray(parsed.opportunities) ||
        typeof parsed.lcpMs !== 'number' ||
        typeof parsed.cls !== 'number' ||
        typeof parsed.totalBlockingTimeMs !== 'number'
      ) return undefined
      return parsed as AuditScores
    } catch {
      return undefined
    }
  }
}

export const leadStore: LeadStore = {
  async save(lead) {
    const redis = getEnquiryRedis()
    const fields = {
      id: lead.id,
      createdAt: lead.createdAt,
      submissionType: lead.submissionType,
      name: lead.name,
      email: lead.email,
      ...(lead.phone ? { phone: lead.phone } : {}),
      service: lead.service,
      message: lead.message,
      ...(lead.website ? { website: lead.website } : {}),
      ...(lead.budget ? { budget: lead.budget } : {}),
      ...(lead.package ? { package: lead.package } : {}),
      ...(lead.auditUrl ? { auditUrl: lead.auditUrl } : {}),
      ...(lead.auditScores ? { auditScores: JSON.stringify(lead.auditScores) } : {}),
      ...(lead.verificationStatus ? { verificationStatus: lead.verificationStatus } : {}),
      status: lead.status,
    }
    const timestamp = Date.parse(lead.createdAt)
    if (!Number.isFinite(timestamp)) throw new Error('Invalid lead timestamp')

    await redis
      .multi()
      .hset(leadKey(lead.id), fields)
      .zadd('leads:index', { score: timestamp, member: lead.id })
      .exec()
  },

  async updateStatus(id, status) {
    await getEnquiryRedis().hset(leadKey(id), { status })
  },

  async updateAuditResult(id, auditUrl, auditScores) {
    await getEnquiryRedis().hset(leadKey(id), {
      auditUrl,
      auditScores: JSON.stringify(auditScores),
    })
  },

  async get(id) {
    const value = await getEnquiryRedis().hgetall<Record<string, unknown>>(leadKey(id))
    return value ? toLeadRecord(value) : null
  },

  async listIds() {
    return getEnquiryRedis().zrange<string[]>('leads:index', 0, -1)
  },

  async listEntries() {
    const entries = await getEnquiryRedis().zrange<[string, number][]>(
      'leads:index',
      0,
      -1,
      { withScores: true },
    )
    return entries.map(([id, score]) => ({ id, score }))
  },

  async delete(id) {
    await getEnquiryRedis()
      .multi()
      .del(leadKey(id))
      .zrem('leads:index', id)
      .exec()
  },
}
