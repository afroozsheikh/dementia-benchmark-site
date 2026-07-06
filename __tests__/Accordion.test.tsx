import { render, screen, fireEvent } from '@testing-library/react'
import { Accordion } from '@/components/Accordion'

const sections = [
  { slug: 'benchmark-pipeline', order: '01', title: 'Benchmark & QA Pipeline', blurb: 'Dataset structure', children: <p>Benchmark content</p> },
  { slug: 'results-diagnostics', order: '02', title: 'Model Results & Diagnostics', blurb: 'VLM scores', children: <p>Results content</p> },
  { slug: 'roadmap', order: '03', title: 'Roadmap', blurb: 'Next steps', children: <p>Roadmap content</p> },
]

describe('Accordion', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      writable: true,
      value: { ...window.location, hash: '' },
    })
  })

  it('renders all section titles and blurbs', () => {
    render(<Accordion sections={sections} />)
    expect(screen.getByText('Benchmark & QA Pipeline')).toBeInTheDocument()
    expect(screen.getByText('Model Results & Diagnostics')).toBeInTheDocument()
    expect(screen.getByText('Roadmap')).toBeInTheDocument()
    expect(screen.getByText('Dataset structure')).toBeInTheDocument()
  })

  it('sections start closed — body content not visible', () => {
    render(<Accordion sections={sections} />)
    expect(screen.queryByText('Benchmark content')).not.toBeInTheDocument()
  })

  it('clicking a header opens the section', () => {
    render(<Accordion sections={sections} />)
    fireEvent.click(screen.getByRole('button', { name: /Benchmark & QA Pipeline/i }))
    expect(screen.getByText('Benchmark content')).toBeInTheDocument()
  })

  it('clicking an open header closes it', () => {
    render(<Accordion sections={sections} />)
    const btn = screen.getByRole('button', { name: /Benchmark & QA Pipeline/i })
    fireEvent.click(btn)
    expect(screen.getByText('Benchmark content')).toBeInTheDocument()
    fireEvent.click(btn)
    expect(screen.queryByText('Benchmark content')).not.toBeInTheDocument()
  })

  it('multiple sections can be open simultaneously', () => {
    render(<Accordion sections={sections} />)
    fireEvent.click(screen.getByRole('button', { name: /Benchmark & QA Pipeline/i }))
    fireEvent.click(screen.getByRole('button', { name: /Roadmap/i }))
    expect(screen.getByText('Benchmark content')).toBeInTheDocument()
    expect(screen.getByText('Roadmap content')).toBeInTheDocument()
  })

  it('sets aria-expanded correctly', () => {
    render(<Accordion sections={sections} />)
    const btn = screen.getByRole('button', { name: /Benchmark & QA Pipeline/i })
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(btn)
    expect(btn).toHaveAttribute('aria-expanded', 'true')
  })
})
