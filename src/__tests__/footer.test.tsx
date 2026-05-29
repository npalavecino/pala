import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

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

  it('renders RSS link', () => {
    expect(screen.getByRole('link', { name: /rss/i })).toBeInTheDocument()
  })

  it('renders footer element', () => {
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
