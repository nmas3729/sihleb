import { headers } from 'next/headers'

type SchemaProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>>
}

export async function Schema({ data }: SchemaProps) {
  const nonce = (await headers()).get('x-nonce') ?? undefined

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
