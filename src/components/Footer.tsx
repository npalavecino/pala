export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-800 mt-24">
      <div className="max-w-2xl mx-auto px-6 py-8 flex items-center justify-between">
        <span className="text-xs text-zinc-400">
          © {new Date().getFullYear()} Nicolás Palavecino
        </span>
        <a
          href="/feed.xml"
          className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          RSS
        </a>
      </div>
    </footer>
  )
}
