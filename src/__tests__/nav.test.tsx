import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

jest.mock('next/link', () => {
  return function Link({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>
  }
})

import Nav from '@/components/Nav'

describe('Nav', () => {
  beforeEach(() => render(<Nav />))

  it('renders logo with dot-slash', () => {
    expect(screen.getByText('./')).toBeInTheDocument()
    expect(screen.getByText('nmpalavecino')).toBeInTheDocument()
  })

  it('logo links to home', () => {
    const logo = screen.getByText('nmpalavecino').closest('a')
    expect(logo).toHaveAttribute('href', '/')
  })

  it('renders posts link pointing to /posts', () => {
    const link = screen.getByRole('link', { name: /posts/i })
    expect(link).toHaveAttribute('href', '/posts')
  })

  it('renders hablemos button linking to /hablemos', () => {
    const link = screen.getByRole('link', { name: /hablemos/i })
    expect(link).toHaveAttribute('href', '/hablemos')
  })

  it('renders header element', () => {
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('renders nav element', () => {
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })
})
