import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

let mockPathname = '/'

jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}))

jest.mock('next/link', () => {
  return function Link({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) {
    return <a href={href} className={className}>{children}</a>
  }
})

import Nav from '@/components/Nav'

describe('Nav', () => {
  beforeEach(() => {
    mockPathname = '/'
  })

  it('renders logo with dot-slash', () => {
    render(<Nav />)
    expect(screen.getByText('./')).toBeInTheDocument()
    expect(screen.getByText('nmpalavecino')).toBeInTheDocument()
  })

  it('logo links to home', () => {
    render(<Nav />)
    const logo = screen.getByText('nmpalavecino').closest('a')
    expect(logo).toHaveAttribute('href', '/')
  })

  it('renders Posts link pointing to /posts', () => {
    render(<Nav />)
    const link = screen.getByRole('link', { name: 'Posts' })
    expect(link).toHaveAttribute('href', '/posts')
  })

  it('renders Hablemos link pointing to /hablemos', () => {
    render(<Nav />)
    const link = screen.getByRole('link', { name: 'Hablemos' })
    expect(link).toHaveAttribute('href', '/hablemos')
  })

  it('renders header element', () => {
    render(<Nav />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('renders nav element', () => {
    render(<Nav />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('applies active classes when on /posts', () => {
    mockPathname = '/posts'
    render(<Nav />)
    const link = screen.getByRole('link', { name: 'Posts' })
    expect(link.className).toContain('font-medium')
    expect(link.className).toContain('shadow-sm')
  })

  it('applies active classes when on /hablemos', () => {
    mockPathname = '/hablemos'
    render(<Nav />)
    const link = screen.getByRole('link', { name: 'Hablemos' })
    expect(link.className).toContain('font-medium')
    expect(link.className).toContain('shadow-sm')
  })

  it('no link is active on home page', () => {
    mockPathname = '/'
    render(<Nav />)
    const posts = screen.getByRole('link', { name: 'Posts' })
    const hablemos = screen.getByRole('link', { name: 'Hablemos' })
    expect(posts.className).not.toContain('font-medium')
    expect(hablemos.className).not.toContain('font-medium')
  })

  it('applies active classes on nested post routes', () => {
    mockPathname = '/posts/my-article'
    render(<Nav />)
    const link = screen.getByRole('link', { name: 'Posts' })
    expect(link.className).toContain('font-medium')
  })
})
