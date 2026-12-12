import { renderOgImage, OG_SIZE } from './_og/template'

export const alt = 'Nicolás Palavecino — Director de TI'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return renderOgImage({
    eyebrow: 'Engineering Leadership · SRE · Plataformas',
    title: 'Nicolás Palavecino',
    subtitle: 'Construyendo plataformas confiables, equipos de alto rendimiento y el futuro del liderazgo tecnológico.',
  })
}
