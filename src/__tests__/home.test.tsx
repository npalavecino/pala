import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => '/',
}))

jest.mock('next/link', () => {
  return function Link({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>
  }
})

jest.mock('@/lib/posts', () => ({
  getAllPosts: () => [
    {
      slug: 'test-post',
      title: 'El futuro del SRE es la observabilidad de negocio',
      excerpt: 'Test excerpt',
      date: '2025-01-06',
      tag: 'sre',
      readingTime: 6,
      published: true,
    },
  ],
}))

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

describe('Nav', () => {
  it('renders the logo', () => {
    render(<Nav />)
    expect(screen.getByText('nmpalavecino')).toBeInTheDocument()
  })

  it('renders posts link', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: /posts/i })).toBeInTheDocument()
  })

  it('renders hablemos link', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: /hablemos/i })).toBeInTheDocument()
  })
})

describe('Footer', () => {
  it('renders copyright', () => {
    render(<Footer />)
    expect(screen.getByText(/Nicolás Palavecino/i)).toBeInTheDocument()
  })

  it('renders LinkedIn link', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument()
  })

  it('renders GitHub link', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /github/i })).toBeInTheDocument()
  })
})
