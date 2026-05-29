import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import PostCover from '@/components/PostCover'

describe('PostCover', () => {
  it('renders gradient fallback when no coverImage', () => {
    const { container } = render(<PostCover tag="sre" title="Test" />)
    expect(container.firstChild).toHaveClass('rounded-t-xl')
  })

  it('renders tag label in gradient fallback', () => {
    render(<PostCover tag="sre" title="Test" />)
    expect(screen.getByText('SRE')).toBeInTheDocument()
  })

  it('renders leadership tag label', () => {
    render(<PostCover tag="leadership" title="Test" />)
    expect(screen.getByText('Liderazgo')).toBeInTheDocument()
  })

  it('renders platform tag label', () => {
    render(<PostCover tag="platform" title="Test" />)
    expect(screen.getByText('Plataforma')).toBeInTheDocument()
  })

  it('renders strategy tag label', () => {
    render(<PostCover tag="strategy" title="Test" />)
    expect(screen.getByText('Estrategia')).toBeInTheDocument()
  })

  it('renders tag icon', () => {
    render(<PostCover tag="sre" title="Test" />)
    expect(screen.getByText('◉')).toBeInTheDocument()
  })

  it('renders image when coverImage provided', () => {
    render(<PostCover tag="sre" coverImage="/test.jpg" title="Mi post" />)
    const img = screen.getByAltText('Mi post')
    expect(img).toHaveAttribute('src', '/test.jpg')
  })

  it('applies sm height by default', () => {
    const { container } = render(<PostCover tag="sre" title="Test" />)
    expect(container.firstChild).toHaveClass('h-36')
  })

  it('applies lg height when size is lg', () => {
    const { container } = render(<PostCover tag="sre" title="Test" size="lg" />)
    expect(container.firstChild).toHaveClass('h-56')
  })
})
