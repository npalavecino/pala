import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import SocialSidebar from '@/components/SocialSidebar'

describe('SocialSidebar', () => {
  beforeEach(() => render(<SocialSidebar />))

  it('renders LinkedIn link', () => {
    const link = screen.getByTitle('LinkedIn')
    expect(link).toHaveAttribute('href', 'https://linkedin.com/in/nmpalavecino')
  })

  it('renders GitHub link', () => {
    const link = screen.getByTitle('GitHub')
    expect(link).toHaveAttribute('href', 'https://github.com/npalavecino')
  })

  it('renders X link', () => {
    const link = screen.getByTitle('X')
    expect(link).toHaveAttribute('href', 'https://x.com/nmpalavecino')
  })

  it('renders newsletter button', () => {
    expect(screen.getByTitle('Newsletter')).toBeInTheDocument()
  })

  it('renders newsletter label', () => {
    expect(screen.getByText('newsletter')).toBeInTheDocument()
  })

  it('social links open in new tab', () => {
    const link = screen.getByTitle('LinkedIn')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('opens newsletter modal on click', () => {
    fireEvent.click(screen.getByTitle('Newsletter'))
    expect(screen.getByText('Suscribirme')).toBeInTheDocument()
  })

  it('shows newsletter description in modal', () => {
    fireEvent.click(screen.getByTitle('Newsletter'))
    expect(screen.getByPlaceholderText('tu@email.com')).toBeInTheDocument()
  })

  it('closes modal on backdrop click', () => {
    fireEvent.click(screen.getByTitle('Newsletter'))
    expect(screen.getByText('Suscribirme')).toBeInTheDocument()
    const backdrop = screen.getByText('Suscribirme').closest('.fixed')!
    fireEvent.click(backdrop)
    expect(screen.queryByText('Suscribirme')).not.toBeInTheDocument()
  })
})
