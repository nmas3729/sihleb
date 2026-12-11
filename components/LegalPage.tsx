import type { ReactNode } from 'react'
import { Header } from '@/components/home/Header'
import { Footer } from '@/components/home/Footer'

type LegalPageProps = {
  title: string
  children: ReactNode
}

export function LegalPage({ title, children }: LegalPageProps) {
  return (
    <>
      <Header />
      <main id="top" tabIndex={-1} className="legal-page">
        <div className="legal-page-header">
          <p className="section-kicker">[ LEGAL ]</p>
          <h1>{title}</h1>
          <p className="legal-updated">Last updated: 12 December 2026</p>
        </div>
        <div className="legal-content">{children}</div>
      </main>
      <Footer />
    </>
  )
}
