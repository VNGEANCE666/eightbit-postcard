import { useState } from 'react'
import { CARD } from '../data/card'
import { chiptune } from '../utils/chiptune'

export function NotesTab() {
  const [revealedIds, setRevealedIds] = useState<string[]>([])

  const toggleNote = (id: string) => {
    chiptune.playFlip()
    setRevealedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <section>
      <h2 className="font-headline text-headline-md text-on-surface">{CARD.notes.title}</h2>
      <p className="mt-2 font-body text-body-md text-muted">{CARD.notes.subtitle}</p>
      <p className="mt-1 font-mono text-stat-mono uppercase text-secondary">{CARD.notes.hint}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {CARD.notes.chips.map((note) => {
          const revealed = revealedIds.includes(note.id)
          return (
            <button
              key={note.id}
              type="button"
              aria-pressed={revealed}
              aria-label={
                revealed ? `${note.chipLabel}: ${note.text}` : `${note.chipLabel}, klik untuk membuka`
              }
              onClick={() => toggleNote(note.id)}
              className="pixel-hover focus-pixel min-h-56 border-4 border-border-pixel bg-surface-elevated p-4 text-left shadow-pixel"
            >
              <span
                key={`${note.id}-${revealed ? 'open' : 'closed'}`}
                className="note-flip block"
              >
                {revealed ? (
                  <>
                    <span className="block font-label text-label-md uppercase text-primary">
                      {note.speaker}
                    </span>
                    <span className="mt-4 block font-body text-body-md leading-relaxed text-on-surface-elevated">
                      {note.text}
                    </span>
                  </>
                ) : (
                  <span className="block font-headline text-headline-md text-secondary">
                    {note.chipLabel}
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
