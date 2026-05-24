import { TAG_LABELS, TAG_GRADIENTS } from '@/lib/posts'
import type { Tag } from '@/lib/posts'

interface PostCoverProps {
  tag: Tag
  coverImage?: string
  title: string
  size?: 'sm' | 'lg'
}

const TAG_ICONS: Record<Tag, string> = {
  sre: '◉',
  leadership: '◎',
  platform: '⬡',
  strategy: '△',
}

export default function PostCover({ tag, coverImage, title, size = 'sm' }: PostCoverProps) {
  const height = size === 'lg' ? 'h-56' : 'h-36'

  if (coverImage) {
    return (
      <div className={`relative ${height} w-full overflow-hidden rounded-t-xl`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className={`relative ${height} w-full rounded-t-xl bg-gradient-to-br ${TAG_GRADIENTS[tag]} flex items-center justify-center`}>
      <div className="flex flex-col items-center gap-2">
        <span className={`${size === 'lg' ? 'text-5xl' : 'text-3xl'} opacity-20 select-none`}>
          {TAG_ICONS[tag]}
        </span>
        <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
          {TAG_LABELS[tag]}
        </span>
      </div>
    </div>
  )
}
