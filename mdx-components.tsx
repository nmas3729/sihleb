import Image from 'next/image'
import type { MDXComponents } from 'mdx/types'
import { createHeadingIdGenerator, getHeadingTextFromNode } from '@/components/insights/heading-ids'

const components: MDXComponents = {
  h1: props => <h1 className="mb-6 mt-12 text-4xl font-extrabold tracking-tight text-[#080a0d]" {...props} />,
  h2: props => <h2 className="mb-5 mt-10 text-3xl font-extrabold tracking-tight text-[#080a0d]" {...props} />,
  h3: props => <h3 className="mb-4 mt-8 text-2xl font-bold tracking-tight text-[#080a0d]" {...props} />,
  h4: props => <h4 className="mb-3 mt-6 text-xl font-bold text-[#080a0d]" {...props} />,
  p: props => <p className="my-5 text-base leading-7 text-[#24282d]" {...props} />,
  a: props => <a className="font-medium text-[#526b16] underline decoration-[#c7ff3d] underline-offset-4 hover:text-[#080a0d]" {...props} />,
  blockquote: props => <blockquote className="my-8 border-l-4 border-[#c7ff3d] pl-5 text-lg italic leading-7 text-[#62676d]" {...props} />,
  ul: props => <ul className="my-5 list-disc space-y-2 pl-6 text-[#24282d]" {...props} />,
  ol: props => <ol className="my-5 list-decimal space-y-2 pl-6 text-[#24282d]" {...props} />,
  li: props => <li className="pl-1 leading-7 marker:text-[#526b16]" {...props} />,
  img: ({ src, alt = '', title }) => {
    if (!src || typeof src !== 'string') {
      throw new Error('MDX images must provide a string src')
    }
    return (
      <Image
        src={src}
        alt={alt}
        title={title}
        width={1200}
        height={675}
        sizes="(max-width: 700px) 100vw, 800px"
        className="my-8 h-auto w-full border border-[#d8d6cf] object-contain"
      />
    )
  },
  code: props => <code className="rounded-sm bg-[#e8e6df] px-1.5 py-0.5 font-mono text-[0.9em] text-[#080a0d]" {...props} />,
  pre: props => <pre className="my-7 overflow-x-auto border border-[#d8d6cf] bg-[#080a0d] p-5 text-sm leading-6 text-[#f4f3ee]" {...props} />,
  table: ({ children, ...props }) => (
    <div className="insight-table-scroll" role="region" aria-label="Scrollable article table" tabIndex={0}>
      <table className="my-7 w-full border-collapse text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: props => <thead className="border-b-2 border-[#080a0d]" {...props} />,
  tbody: props => <tbody className="divide-y divide-[#d8d6cf]" {...props} />,
  tr: props => <tr className="border-b border-[#d8d6cf]" {...props} />,
  th: props => <th className="px-3 py-2 font-bold text-[#080a0d]" {...props} />,
  td: props => <td className="px-3 py-2 text-[#24282d]" {...props} />,
}

export function createInsightHeadingComponents(): Pick<MDXComponents, 'h2' | 'h3'> {
  const getNextHeadingId = createHeadingIdGenerator()

  return {
    h2: ({ children, ...props }) => (
      <h2 {...props} id={getNextHeadingId(getHeadingTextFromNode(children) || 'Section')} className="insight-content-heading mb-5 mt-10 text-3xl font-extrabold tracking-tight text-[#080a0d]">
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 {...props} id={getNextHeadingId(getHeadingTextFromNode(children) || 'Section')} className="insight-content-heading mb-4 mt-8 text-2xl font-bold tracking-tight text-[#080a0d]">
        {children}
      </h3>
    ),
  }
}

export function useMDXComponents(): MDXComponents {
  return components
}
