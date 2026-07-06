'use client'

import { useState, useEffect, useRef } from 'react'

export interface AccordionSection {
  slug: string
  order: string
  title: string
  blurb: string
  children: React.ReactNode
}

interface AccordionProps {
  sections: AccordionSection[]
}

export function Accordion({ sections }: AccordionProps) {
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(new Set())
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash && sections.some(s => s.slug === hash)) {
      setOpenSlugs(new Set([hash]))
      setTimeout(() => {
        sectionRefs.current[hash]?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    }
  }, [sections])

  function toggle(slug: string) {
    setOpenSlugs(prev => {
      const next = new Set(prev)
      if (next.has(slug)) {
        next.delete(slug)
        history.replaceState(null, '', window.location.pathname)
      } else {
        next.add(slug)
        history.replaceState(null, '', `#${slug}`)
      }
      return next
    })
  }

  return (
    <div className="space-y-2.5">
      {sections.map(section => {
        const isOpen = openSlugs.has(section.slug)
        return (
          <div
            key={section.slug}
            ref={el => { sectionRefs.current[section.slug] = el }}
            className={`bg-brand-card rounded-lg overflow-hidden transition-all ${
              isOpen ? 'border-l-4 border-brand-accent' : ''
            }`}
          >
            <button
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-700/30 transition-colors"
              onClick={() => toggle(section.slug)}
              aria-expanded={isOpen}
              aria-label={section.title}
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-brand-accent text-sm font-mono font-bold">
                    {section.order}
                  </span>
                  <span className="text-slate-100 font-semibold text-base">
                    {section.title}
                  </span>
                </div>
                <p className="text-slate-400 text-xs mt-1 ml-9">{section.blurb}</p>
              </div>
              <span className="text-slate-500 text-lg ml-4 shrink-0">
                {isOpen ? '▾' : '▸'}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-6 pt-3 border-t border-brand-border prose prose-invert prose-sm max-w-none">
                {section.children}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
