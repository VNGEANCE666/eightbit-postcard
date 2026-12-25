import { useEffect, useRef, useState } from 'react'
import { CARD, type Memory } from '../data/card'
import { chiptune } from '../utils/chiptune'

type InstagramWindow = Window & {
  instgrm?: { Embeds?: { process: () => void } }
}

const INSTAGRAM_EMBED_SRC = 'https://www.instagram.com/embed.js'

export function GalleryTab() {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null)
  const [embedStatus, setEmbedStatus] = useState<'loading' | 'ready' | 'failed'>('failed')
  const embedRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!selectedMemory) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        chiptune.playClick()
        setSelectedMemory(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedMemory])

  useEffect(() => {
    if (!selectedMemory?.instagramUrl) return

    let cancelled = false
    let readyChecks = 0

    const markReadyIfRendered = () => {
      if (cancelled) return false
      const iframe = embedRef.current?.querySelector('iframe')
      if (iframe) {
        setEmbedStatus('ready')
        return true
      }
      return false
    }

    const timeoutId = window.setTimeout(() => {
      if (!cancelled && !markReadyIfRendered()) setEmbedStatus('failed')
    }, 5000)

    const pollId = window.setInterval(() => {
      readyChecks += 1
      if (markReadyIfRendered() || readyChecks > 20) window.clearInterval(pollId)
    }, 300)

    const processEmbed = () => {
      ;(window as unknown as InstagramWindow).instgrm?.Embeds?.process()
      window.setTimeout(markReadyIfRendered, 400)
      window.setTimeout(markReadyIfRendered, 1200)
    }

    const existing = document.querySelector(
      `script[src="${INSTAGRAM_EMBED_SRC}"]`,
    ) as HTMLScriptElement | null

    if (existing) {
      if ((window as unknown as InstagramWindow).instgrm?.Embeds) processEmbed()
      else existing.addEventListener('load', processEmbed, { once: true })
    } else {
      const script = document.createElement('script')
      script.async = true
      script.src = INSTAGRAM_EMBED_SRC
      script.onload = processEmbed
      script.onerror = () => {
        if (!cancelled) setEmbedStatus('failed')
      }
      document.body.appendChild(script)
    }

    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
      window.clearInterval(pollId)
    }
  }, [selectedMemory])

  const openMemory = (memory: Memory) => {
    chiptune.playClick()
    setEmbedStatus(memory.instagramUrl ? 'loading' : 'failed')
    setSelectedMemory(memory)
  }

  const closeMemory = () => {
    chiptune.playClick()
    setSelectedMemory(null)
  }

  return (
    <section className="min-w-0">
      <div className="flex min-w-0 flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h2 className="break-words font-headline text-headline-md text-on-surface">
            {CARD.gallery.title}
          </h2>
          <p className="mt-2 break-words font-body text-body-md text-muted">
            {CARD.gallery.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-6 grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">
        {CARD.gallery.memories.map((memory) => (
          <article
            key={memory.id}
            className="min-w-0 border-2 border-border-pixel bg-surface-elevated p-3 shadow-pixel-sm sm:p-4"
          >
            <button
              type="button"
              onClick={() => openMemory(memory)}
              className="pixel-hover focus-pixel pointer-events-auto relative block w-full min-w-0 border-2 border-border-pixel bg-background p-2 text-left"
              aria-label={`Buka kenangan: ${memory.title}`}
            >
              <img
                src={memory.imageSrc}
                alt={memory.imageAlt}
                loading="lazy"
                className="pixel-art h-36 w-full min-w-0 object-contain sm:h-44"
              />
              <span className="pointer-events-none absolute left-2 top-2 max-w-[calc(100%-1rem)] break-words border-2 border-border-pixel bg-primary px-2 py-1 font-mono text-stat-mono uppercase text-on-primary">
                {memory.tag}
              </span>
            </button>
            <h3 className="mt-4 break-words font-title text-title-sm text-secondary">
              {memory.title}
            </h3>
            <p className="mt-2 break-words font-body text-body-md text-on-surface-elevated">
              {memory.caption}
            </p>
          </article>
        ))}
      </div>

      {selectedMemory && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-background/80 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedMemory.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMemory()
          }}
        >
          <div className="pixel-decor-corners card-enter relative my-3 flex max-h-[85dvh] w-full max-w-lg min-w-0 flex-col overflow-y-auto border-4 border-border-pixel bg-surface p-4 shadow-pixel sm:my-4 md:p-6">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <p className="min-w-0 break-words font-mono text-stat-mono uppercase text-secondary">
                {selectedMemory.tag}
              </p>
              <button
                type="button"
                onClick={closeMemory}
                className="pixel-hover focus-pixel shrink-0 border-2 border-border-pixel bg-surface-elevated px-3 py-1 font-label text-label-md text-on-surface-elevated shadow-pixel-sm"
                aria-label="Tutup"
              >
                X
              </button>
            </div>

            <div className="mt-4 min-w-0 overflow-hidden border-2 border-border-pixel bg-background p-2">
              {selectedMemory.instagramUrl ? (
                <div ref={embedRef} className="instagram-embed-wrap">
                  {embedStatus !== 'ready' && (
                    <img
                      src={selectedMemory.imageSrc}
                      alt={selectedMemory.imageAlt}
                      className={`pixel-art mx-auto w-full object-contain ${embedStatus === 'loading' ? 'max-h-48 opacity-70' : 'max-h-72'}`}
                    />
                  )}
                  {embedStatus === 'loading' && (
                    <p className="mt-2 text-center font-mono text-stat-mono uppercase text-muted">
                      Memuat postingan Instagram...
                    </p>
                  )}
                  {embedStatus !== 'failed' && (
                    <blockquote
                      className="instagram-media"
                      data-instgrm-permalink={selectedMemory.instagramUrl}
                      data-instgrm-version="14"
                      style={{ margin: 0, width: '100%', minWidth: 0, maxWidth: '100%' }}
                    >
                      <a href={selectedMemory.instagramUrl} target="_blank" rel="noopener noreferrer">
                        {selectedMemory.instagramLabel ?? 'Lihat di Instagram'}
                      </a>
                    </blockquote>
                  )}
                </div>
              ) : (
                <img
                  src={selectedMemory.imageSrc}
                  alt={selectedMemory.imageAlt}
                  className="pixel-art mx-auto max-h-72 w-full object-contain"
                />
              )}
            </div>

            <h3 className="mt-4 break-words font-headline text-headline-md text-primary">
              {selectedMemory.title}
            </h3>
            <p className="mt-3 break-words font-body text-body-md leading-relaxed text-on-surface">
              {selectedMemory.caption}
            </p>

            <div className="mt-5 flex min-w-0 flex-wrap gap-3">
              {selectedMemory.instagramUrl && (
                <a
                  href={selectedMemory.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-hover focus-pixel inline-block border-2 border-border-pixel bg-secondary px-4 py-2 font-label text-label-md text-on-secondary shadow-pixel-sm"
                >
                  {selectedMemory.instagramLabel ?? 'BUKA DI INSTAGRAM'}
                </a>
              )}
              <button
                type="button"
                onClick={closeMemory}
                className="pixel-hover focus-pixel border-2 border-border-pixel bg-surface-elevated px-4 py-2 font-label text-label-md text-on-surface-elevated shadow-pixel-sm"
              >
                TUTUP
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
