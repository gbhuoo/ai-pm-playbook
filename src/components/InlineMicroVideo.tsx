import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Play } from 'lucide-react'
import { getVideoById, resolveMediaUrl, type VideoId } from '../data/videos'

interface InlineMicroVideoProps {
  videoId: VideoId
  defaultOpen?: boolean
}

export function InlineMicroVideo({ videoId, defaultOpen = false }: InlineMicroVideoProps) {
  const [open, setOpen] = useState(defaultOpen)
  const video = getVideoById(videoId)

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--surface-subtle)]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
            <Play className="ml-0.5 h-3 w-3" />
          </span>
          <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--accent)]">
            {video.ep}
          </span>
          <span className="truncate text-xs font-medium text-[var(--ink)]">
            3D 原理微课：{video.title}
          </span>
          <span className="hidden shrink-0 text-[11px] tabular-nums text-[var(--ink-muted)] sm:inline">
            {video.duration}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-[var(--ink-secondary)]">
          <span>{open ? '收起' : '展开观看'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key={`inline-${video.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="border-t border-[var(--border)] bg-white p-3 sm:p-4">
              <div className="mx-auto max-w-3xl overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={resolveMediaUrl(video.poster)}
                  className="aspect-video w-full bg-white object-contain"
                >
                  <source src={resolveMediaUrl(video.file)} type="video/mp4" />
                </video>
              </div>
              <div className="mx-auto mt-2.5 flex max-w-3xl flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--ink-secondary)]">
                <span>{video.subtitle}</span>
                <div className="flex flex-wrap gap-1.5">
                  {video.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
