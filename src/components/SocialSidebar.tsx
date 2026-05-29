'use client'

import { useState } from 'react'

const LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/nmpalavecino',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/npalavecino',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/nmpalavecino',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
]

export default function SocialSidebar() {
  const [showNewsletter, setShowNewsletter] = useState(false)

  return (
    <>
      {/* Sidebar flotante */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-1 bg-white dark:bg-zinc-950 border border-l-0 border-zinc-200 dark:border-zinc-800 rounded-r-lg py-3 px-2 shadow-sm">
        {LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            title={link.name}
          >
            {link.icon}
          </a>
        ))}

        <div className="w-5 border-t border-zinc-200 dark:border-zinc-800 my-1" />

        {/* Newsletter */}
        <button
          onClick={() => setShowNewsletter(true)}
          className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          title="Newsletter"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        </button>

        {/* Label vertical */}
        <span className="text-[9px] font-medium text-zinc-300 dark:text-zinc-600 tracking-widest uppercase mt-1" style={{ writingMode: 'vertical-rl' }}>
          newsletter
        </span>
      </div>

      {/* Modal Newsletter */}
      {showNewsletter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowNewsletter(false)}>
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-8 max-w-md mx-4 shadow-xl border border-zinc-200 dark:border-zinc-800" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-medium mb-2">Newsletter</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
              Ideas sobre liderazgo tecnológico, SRE y plataformas. Sin spam — un email cuando publico algo que vale la pena.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-2.5 border border-zinc-200 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-950 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
              />
              <button className="px-5 py-2.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap">
                Suscribirme
              </button>
            </div>
            <p className="text-xs text-zinc-400 mt-3">Próximamente — estamos preparando el primer envío.</p>
          </div>
        </div>
      )}
    </>
  )
}
