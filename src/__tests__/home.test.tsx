import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

jest.mock('next/link', () => {
  return function Link({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>
  }
})

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

describe('Home page components', () => {
  it('renders nav and footer together', () => {
    render(
      <>
        <Nav />
        <Footer />
      </>
    )
    expect(screen.getByText('nmpalavecino')).toBeInTheDocument()
    expect(screen.getByText(/Nicolás Palavecino/i)).toBeInTheDocument()
  })

  it('all nav links have valid hrefs', () => {
    render(<Nav />)
    const links = screen.getAllByRole('link')
    links.forEach(link => {
      expect(link).toHaveAttribute('href')
      expect(link.getAttribute('href')).not.toBe('')
    })
  })
})
