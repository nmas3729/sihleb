export type JsonRequestBody =
  | { ok: true; value: unknown }
  | { ok: false; reason: 'invalid_request' | 'request_too_large' }

export async function readJsonRequestBody(request: Request, maxBytes: number): Promise<JsonRequestBody> {
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (contentType !== 'application/json') return { ok: false, reason: 'invalid_request' }

  const contentLength = request.headers.get('content-length')
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) return { ok: false, reason: 'invalid_request' }
    if (Number(contentLength) > maxBytes) return { ok: false, reason: 'request_too_large' }
  }

  const reader = request.body?.getReader()
  if (!reader) return { ok: false, reason: 'invalid_request' }

  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => undefined)
        return { ok: false, reason: 'request_too_large' }
      }
      chunks.push(value)
    }

    const bytes = new Uint8Array(totalBytes)
    let offset = 0
    for (const chunk of chunks) {
      bytes.set(chunk, offset)
      offset += chunk.byteLength
    }

    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    return { ok: true, value: JSON.parse(text) as unknown }
  } catch {
    return { ok: false, reason: 'invalid_request' }
  } finally {
    reader.releaseLock()
  }
}
