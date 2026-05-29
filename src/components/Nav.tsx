'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/posts', label: 'Posts' },
  { href: '/hablemos', label: 'Hablemos' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <header className="border-b border-zinc-100 dark:border-zinc-800">
      <nav className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between" role="navigation">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight hover:opacity-70 transition-opacity"
        >
          <span className="text-zinc-400">./</span>nmpalavecino
        </Link>

        <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (pathname?.startsWith(link.href + '/') ?? false)

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs px-4 py-1.5 rounded-md transition-all duration-200 ${
                  isActive
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-medium shadow-sm'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
