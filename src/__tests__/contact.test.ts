import { validateContact, serviceLabel, SERVICES, MAX_LENGTHS } from '@/lib/contact'

const valid = { service: 'advisory', name: 'Ana', email: 'ana@empresa.cl', message: 'Hola' }

describe('validateContact', () => {
  it('accepts a valid message', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('requires every field', () => {
    const errors = validateContact({ service: '', name: ' ', email: '', message: '' })
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'service'])
  })

  it('rejects an unknown service', () => {
    expect(validateContact({ ...valid, service: 'hacking' }).service).toBeDefined()
  })

  it('rejects malformed emails', () => {
    expect(validateContact({ ...valid, email: 'ana@empresa' }).email).toBe('Email inválido')
    expect(validateContact({ ...valid, email: 'ana empresa@x.cl' }).email).toBe('Email inválido')
  })

  it('rejects fields over the max length', () => {
    const errors = validateContact({
      ...valid,
      name: 'a'.repeat(MAX_LENGTHS.name + 1),
      message: 'a'.repeat(MAX_LENGTHS.message + 1),
    })
    expect(errors.name).toBe('El nombre es demasiado largo')
    expect(errors.message).toBe('El mensaje es demasiado largo')
  })
})

describe('serviceLabel', () => {
  it('returns the Spanish label for each service', () => {
    SERVICES.forEach((s) => expect(serviceLabel(s.id)).toBe(s.label))
  })

  it('falls back to the raw id', () => {
    expect(serviceLabel('otro')).toBe('otro')
  })
})
