import { render, screen } from '@testing-library/react'
import { MethodCard } from '@/components/MethodCard'

describe('MethodCard', () => {
  it('renders label, title, cost, and venue', () => {
    render(
      <MethodCard label="A" title="Counterfactual-pair fine-tuning" cost="2–3 days GPU" venue="AAAI main track">
        Description text
      </MethodCard>
    )
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('Counterfactual-pair fine-tuning')).toBeInTheDocument()
    expect(screen.getByText((content, element) => content.includes('2–3 days GPU'))).toBeInTheDocument()
    expect(screen.getByText((content, element) => content.includes('AAAI main track'))).toBeInTheDocument()
    expect(screen.getByText('Description text')).toBeInTheDocument()
  })

  it('shows recommended badge when recommended prop is true', () => {
    render(
      <MethodCard label="A" title="Title" cost="Days" venue="AAAI" recommended>
        Body
      </MethodCard>
    )
    expect(screen.getByText(/recommended/i)).toBeInTheDocument()
  })

  it('does not show recommended badge when recommended is omitted', () => {
    render(
      <MethodCard label="B" title="Title" cost="Days" venue="ML4H">
        Body
      </MethodCard>
    )
    expect(screen.queryByText(/recommended/i)).not.toBeInTheDocument()
  })

  it('renders children as the card body', () => {
    render(
      <MethodCard label="C" title="RAG" cost="Weeks" venue="CHIL">
        <span data-testid="body-content">Detailed description here</span>
      </MethodCard>
    )
    expect(screen.getByTestId('body-content')).toBeInTheDocument()
  })
})
