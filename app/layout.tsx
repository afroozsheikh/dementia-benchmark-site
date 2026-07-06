import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dementia Benchmark',
  description: 'VLM evaluation on caregiver behaviour in dementia care — Afrouz Sheikholeslami',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-brand-bg text-slate-200">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}
