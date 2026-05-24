import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import ContactForm from '@/components/ContactForm'

describe('ContactForm', () => {
  beforeEach(() => render(<ContactForm />))

  describe('rendering', () => {
    it('renders Advisory service option', () => {
      expect(screen.getByText('Advisory')).toBeInTheDocument()
    })

    it('renders Consulting service option', () => {
      expect(screen.getByText('Consulting')).toBeInTheDocument()
    })

    it('renders Mentoring service option', () => {
      expect(screen.getByText('Mentoring')).toBeInTheDocument()
    })

    it('renders Speaking service option', () => {
      expect(screen.getByText('Speaking')).toBeInTheDocument()
    })

    it('renders name input', () => {
      expect(screen.getByPlaceholderText(/nombre y apellido/i)).toBeInTheDocument()
    })

    it('renders email input', () => {
      expect(screen.getByPlaceholderText(/tu@email.com/i)).toBeInTheDocument()
    })

    it('renders message textarea', () => {
      expect(screen.getByPlaceholderText(/contame brevemente/i)).toBeInTheDocument()
    })

    it('renders submit button', () => {
      expect(screen.getByRole('button', { name: /enviar mensaje/i })).toBeInTheDocument()
    })
  })

  describe('validation', () => {
    it('shows service error when submitting without selecting service', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      expect(screen.getByText(/elegí un tipo de colaboración/i)).toBeInTheDocument()
    })

    it('shows name error when name is empty', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      expect(screen.getByText(/tu nombre es requerido/i)).toBeInTheDocument()
    })

    it('shows email error when email is empty', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      expect(screen.getByText(/el email es requerido/i)).toBeInTheDocument()
    })

    it('shows message error when message is empty', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      expect(screen.getByText(/contame de qué se trata/i)).toBeInTheDocument()
    })

    it('clears name error when user types', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      const nameInput = screen.getByPlaceholderText(/nombre y apellido/i)
      fireEvent.change(nameInput, { target: { value: 'Nicolás' } })
      expect(screen.queryByText(/tu nombre es requerido/i)).not.toBeInTheDocument()
    })

    it('clears email error when user types', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      const emailInput = screen.getByPlaceholderText(/tu@email.com/i)
      fireEvent.change(emailInput, { target: { value: 'test@test.com' } })
      expect(screen.queryByText(/el email es requerido/i)).not.toBeInTheDocument()
    })
  })

  describe('service selection', () => {
    it('selects Advisory service on click', () => {
      const btn = screen.getByText('Advisory').closest('button')!
      fireEvent.click(btn)
      expect(btn).toHaveClass('border-zinc-900')
    })

    it('clears service error when service is selected', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      expect(screen.getByText(/elegí un tipo de colaboración/i)).toBeInTheDocument()
      fireEvent.click(screen.getByText('Advisory').closest('button')!)
      expect(screen.queryByText(/elegí un tipo de colaboración/i)).not.toBeInTheDocument()
    })
  })
})
