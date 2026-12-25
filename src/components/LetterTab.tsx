import { useEffect, useMemo, useState } from 'react'
import { CARD } from '../data/card'
import { chiptune } from '../utils/chiptune'

export function LetterTab() {
  const reducedMotion = useMemo(
    () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )
  const [visibleCount, setVisibleCount] = useState(() =>
    reducedMotion ? CARD.letter.body.length : 0,
  )

  useEffect(() => {
    if (visibleCount >= CARD.letter.body.length) return
    const timer = window.setTimeout(() => {
      setVisibleCount((current) => Math.min(current + 1, CARD.letter.body.length))
    }, 45)
    return () => window.clearTimeout(timer)
  }, [visibleCount])

  const isTyping = visibleCount < CARD.letter.body.length

  const replay = () => {
    chiptune.playReplay()
    setVisibleCount(reducedMotion ? CARD.letter.body.length : 0)
  }

  return (
    <article className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-label text-label-md uppercase text-secondary">{CARD.letter.badge}</p>
        <p className="font-mono text-stat-mono uppercase text-muted">{CARD.letter.date}</p>
      </div>

      <div className="mt-5 border-2 border-border-pixel bg-surface-elevated p-5 shadow-pixel-sm md:p-8">
        <h2 className="font-title text-title-sm text-primary md:text-headline-md">
          {CARD.letter.title}
        </h2>

        <p
          className="mt-5 min-h-64 whitespace-pre-line font-body text-body-lg leading-relaxed text-on-surface-elevated md:min-h-72"
          aria-label={CARD.letter.body}
        >
          <span aria-hidden="true">{CARD.letter.body.slice(0, visibleCount)}</span>
          {isTyping && (
            <span className="cursor-blink" aria-hidden="true">
              _
            </span>
          )}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-border-pixel pt-5">
          <p className="whitespace-pre-line font-body text-body-md text-muted">
            {CARD.letter.signature}
          </p>
          <button
            type="button"
            onClick={replay}
            className="pixel-hover focus-pixel border-2 border-border-pixel bg-secondary px-4 py-2 font-label text-label-md text-on-secondary shadow-pixel-sm"
          >
            {CARD.letter.replayButton}
          </button>
        </div>
      </div>
    </article>
  )
}
