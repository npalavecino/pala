import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import ContactForm from '@/components/ContactForm'

describe('ContactForm', () => {
  beforeEach(() => render(<ContactForm />))

  describe('rendering', () => {
    it('renders Asesoría service option', () => {
      expect(screen.getByText('Asesoría')).toBeInTheDocument()
    })

    it('renders Consultoría service option', () => {
      expect(screen.getByText('Consultoría')).toBeInTheDocument()
    })

    it('renders Mentoría service option', () => {
      expect(screen.getByText('Mentoría')).toBeInTheDocument()
    })

    it('renders Charlas service option', () => {
      expect(screen.getByText('Charlas')).toBeInTheDocument()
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
    it('selects Asesoría service on click', () => {
      const btn = screen.getByText('Asesoría').closest('button')!
      fireEvent.click(btn)
      expect(btn).toHaveClass('border-zinc-900')
    })

    it('clears service error when service is selected', () => {
      fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
      expect(screen.getByText(/elegí un tipo de colaboración/i)).toBeInTheDocument()
      fireEvent.click(screen.getByText('Asesoría').closest('button')!)
      expect(screen.queryByText(/elegí un tipo de colaboración/i)).not.toBeInTheDocument()
    })
  })
})

describe('ContactForm submission', () => {
  const originalFetch = global.fetch

  function fillValidForm() {
    fireEvent.click(screen.getByText('Asesoría').closest('button')!)
    fireEvent.change(screen.getByPlaceholderText(/nombre y apellido/i), { target: { value: 'Ana' } })
    fireEvent.change(screen.getByPlaceholderText(/tu@email.com/i), { target: { value: 'ana@empresa.cl' } })
    fireEvent.change(screen.getByPlaceholderText(/contame brevemente/i), { target: { value: 'Hola' } })
    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))
  }

  afterEach(() => {
    global.fetch = originalFetch
  })

  it('posts to /api/contact and shows success', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) })
    global.fetch = fetchMock as unknown as typeof fetch
    render(<ContactForm />)
    fillValidForm()

    expect(await screen.findByText('Mensaje enviado')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }))
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body)
    expect(sent).toMatchObject({ service: 'advisory', name: 'Ana', email: 'ana@empresa.cl', message: 'Hola' })
  })

  it('shows the server error when sending fails', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'El formulario no está disponible.' }),
    }) as unknown as typeof fetch
    render(<ContactForm />)
    fillValidForm()

    expect(await screen.findByRole('alert')).toHaveTextContent('El formulario no está disponible.')
    expect(screen.queryByText('Mensaje enviado')).not.toBeInTheDocument()
  })

  it('shows field errors returned by the server', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ errors: { email: 'Email inválido' } }),
    }) as unknown as typeof fetch
    render(<ContactForm />)
    fillValidForm()

    expect(await screen.findByText('Email inválido')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent(/no pude enviar/i)
  })

  it('shows a network error when fetch throws', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch
    render(<ContactForm />)
    fillValidForm()

    expect(await screen.findByRole('alert')).toHaveTextContent(/sin conexión/i)
  })
})
