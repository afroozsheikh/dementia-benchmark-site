import { render, screen } from '@testing-library/react'
import { StatsStrip } from '@/components/StatsStrip'

const stats = [
  { label: 'Videos', value: 56 },
  { label: 'BPSD categories', value: 8 },
  { label: 'QA categories', value: 12 },
  { label: 'Models evaluated', value: 5 },
]

describe('StatsStrip', () => {
  it('renders all four stat tiles', () => {
    render(<StatsStrip stats={stats} />)
    expect(screen.getByText('56')).toBeInTheDocument()
    expect(screen.getByText('Videos')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('BPSD categories')).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('QA categories')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Models evaluated')).toBeInTheDocument()
  })

  it('renders exactly four tiles', () => {
    const { container } = render(<StatsStrip stats={stats} />)
    const values = container.querySelectorAll('[data-testid="stat-tile"]')
    expect(values).toHaveLength(4)
  })
})
