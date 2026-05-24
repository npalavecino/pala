import Link from 'next/link'

export default function Nav() {
  return (
    <header className="border-b border-zinc-100 dark:border-zinc-800">
      <nav className="max-w-2xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight hover:opacity-70 transition-opacity"
        >
          <span className="text-zinc-400">#</span>nmpalavecino
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/posts"
            className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            posts
          </Link>
          <Link
            href="/contact"
            className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            contacto
          </Link>
          <Link
            href="/contact"
            className="text-xs px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
          >
            work with me
          </Link>
        </div>
      </nav>
    </header>
  )
}
