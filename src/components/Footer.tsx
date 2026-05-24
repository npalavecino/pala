import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-800 mt-24">
      <div className="max-w-2xl mx-auto px-6 py-8 flex items-center justify-between">
        <span className="text-xs text-zinc-400">
          © {new Date().getFullYear()} Nicolás Palavecino
        </span>
        <div className="flex items-center gap-5">
          <a
            href="https://linkedin.com/in/nmpalavecino"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/npalavecino"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            GitHub
          </a>
          <Link
            href="/feed.xml"
            className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            RSS
          </Link>
        </div>
      </div>
    </footer>
  )
}
