import { loadSections } from '@/lib/content'
import { getLastCommitDate } from '@/lib/build-info'
import { StatsStrip } from '@/components/StatsStrip'
import { Accordion } from '@/components/Accordion'
import type { AccordionSection } from '@/components/Accordion'
import statsData from '@/data/stats.json'

export default async function Home() {
  const sections = await loadSections()
  const lastUpdated = getLastCommitDate()

  const stats = [
    { label: 'Videos', value: statsData.videos },
    { label: 'BPSD categories', value: statsData.bpsd },
    { label: 'QA categories', value: statsData.qa },
    { label: 'Models evaluated', value: statsData.models },
  ]

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      {/* Header */}
      <header className="text-center mb-8 pb-8 border-b border-slate-800">
        <h1 className="text-4xl font-bold text-slate-50 tracking-tight">
          Dementia Benchmark
        </h1>
        <p className="text-slate-400 text-sm mt-3">
          VLM evaluation on caregiver behaviour&nbsp;·&nbsp;Afrouz Sheikholeslami&nbsp;·&nbsp;updated {lastUpdated}
        </p>
      </header>

      {/* Stats */}
      <StatsStrip stats={stats} />

      {/* Accordion sections */}
      <Accordion sections={sections as AccordionSection[]} />

      <footer className="mt-12 text-center text-xs text-slate-600">
        DementiaCare-Bench · Macquarie University
      </footer>
    </main>
  )
}
