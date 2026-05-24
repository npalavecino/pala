import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import ContactForm from '@/components/ContactForm'

describe('ContactForm', () => {
  it('renders all service options', () => {
    render(<ContactForm />)
    expect(screen.getByText('Advisory')).toBeInTheDocument()
    expect(screen.getByText('Consulting')).toBeInTheDocument()
    expect(screen.getByText('Mentoring')).toBeInTheDocument()
    expect(screen.getByText('Speaking')).toBeInTheDocument()
  })

  it('renders name input', () => {
    render(<ContactForm />)
    expect(screen.getByPlaceholderText(/nombre y apellido/i)).toBeInTheDocument()
  })

  it('renders email input', () => {
    render(<ContactForm />)
    expect(screen.getByPlaceholderText(/tu@email.com/i)).toBeInTheDocument()
  })

  it('renders message textarea', () => {
    render(<ContactForm />)
    expect(screen.getByPlaceholderText(/contame brevemente/i)).toBeInTheDocument()
  })

  it('renders submit button', () => {
    render(<ContactForm />)
    expect(screen.getByRole('button', { name: /enviar mensaje/i })).toBeInTheDocument()
  })

  it('shows error when submitting empty form', async () => {
    render(<ContactForm />)
    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
    expect(screen.getByText(/elegí un tipo de colaboración/i)).toBeInTheDocument()
  })
})
