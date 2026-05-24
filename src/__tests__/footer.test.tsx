import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

jest.mock('next/link', () => {
  return function Link({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>
  }
})

import Footer from '@/components/Footer'

describe('Footer', () => {
  beforeEach(() => render(<Footer />))

  it('renders copyright with name', () => {
    expect(screen.getByText(/Nicolás Palavecino/i)).toBeInTheDocument()
  })

  it('renders current year in copyright', () => {
    const year = new Date().getFullYear().toString()
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument()
  })

  it('renders LinkedIn link with correct href', () => {
    const link = screen.getByRole('link', { name: /linkedin/i })
    expect(link).toHaveAttribute('href', 'https://linkedin.com/in/nmpalavecino')
  })

  it('renders GitHub link with correct href', () => {
    const link = screen.getByRole('link', { name: /github/i })
    expect(link).toHaveAttribute('href', 'https://github.com/npalavecino')
  })

  it('LinkedIn opens in new tab', () => {
    const link = screen.getByRole('link', { name: /linkedin/i })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('GitHub opens in new tab', () => {
    const link = screen.getByRole('link', { name: /github/i })
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('renders RSS link', () => {
    expect(screen.getByRole('link', { name: /rss/i })).toBeInTheDocument()
  })

  it('renders footer element', () => {
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
