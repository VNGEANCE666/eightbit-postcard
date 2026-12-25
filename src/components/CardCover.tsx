import { CARD } from '../data/card'
import { CardControls, type CardControlsProps } from './CardControls'

interface CardCoverProps extends CardControlsProps {
  onOpen: () => void
}

export function CardCover({ onOpen, ...controls }: CardCoverProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl min-w-0 items-center justify-center px-3 py-8 sm:px-4 sm:py-10">
      <section className="card-enter w-full min-w-0 border-4 border-border-pixel bg-surface p-4 text-center shadow-pixel sm:p-6 md:p-10">
        <p className="font-label text-label-md uppercase text-secondary">{CARD.cover.eyebrow}</p>

        <img
          src={CARD.cover.avatarSrc}
          alt={CARD.cover.avatarAlt}
          className="mx-auto mt-6 h-40 w-40 border-4 border-border-pixel bg-surface-elevated object-cover shadow-pixel-sm md:h-48 md:w-48"
        />

        <h1 className="mt-6 break-words font-headline text-display-lg-mobile leading-relaxed text-on-surface md:text-display-lg">
          {CARD.cover.title}
        </h1>

        <p className="mx-auto mt-4 max-w-lg font-body text-body-lg text-muted">
          {CARD.cover.subtitle}
        </p>

        <div className="my-7 border-t-2 border-dashed border-border-pixel" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpen}
          className="pixel-hover focus-pixel inline-block border-4 border-border-pixel bg-primary px-8 py-4 font-headline text-headline-md text-on-primary shadow-pixel"
        >
          {CARD.cover.sealButton}
        </button>

        <p className="mt-4 font-body text-body-md text-muted">{CARD.cover.hint}</p>

        <p className="mt-6 font-mono text-stat-mono uppercase text-secondary">
          {CARD.cover.stamp}
        </p>
        <p className="font-mono text-stat-mono uppercase text-muted">
          {CARD.recipient} // {CARD.level}
        </p>

        <CardControls {...controls} className="mt-8 min-w-0 justify-center" />
      </section>
    </main>
  )
}
