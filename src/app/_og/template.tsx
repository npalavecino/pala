import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

const ACCENTS: Record<string, string> = {
  sre: '#7c3aed',
  leadership: '#059669',
  platform: '#2563eb',
  strategy: '#d97706',
  default: '#a1a1aa',
}

interface OgTemplateProps {
  eyebrow: string
  title: string
  subtitle?: string
  accentKey?: string
}

/** Imagen PNG 1200×630 para LinkedIn, X y WhatsApp (no aceptan SVG). */
export function renderOgImage({ eyebrow, title, subtitle, accentKey = 'default' }: OgTemplateProps) {
  const accent = ACCENTS[accentKey] ?? ACCENTS.default

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#09090b',
          color: '#fafafa',
          borderLeft: `16px solid ${accent}`,
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: accent, letterSpacing: 4, textTransform: 'uppercase' }}>
          {eyebrow}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: title.length > 60 ? 56 : 68, fontWeight: 600, lineHeight: 1.15 }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: 28, color: '#a1a1aa', lineHeight: 1.4 }}>{subtitle}</div>
          ) : null}
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#71717a' }}>./nmpalavecinov.com</div>
      </div>
    ),
    OG_SIZE,
  )
}
