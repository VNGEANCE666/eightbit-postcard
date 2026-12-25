import { CARD } from '../data/card'

export interface CardControlsProps {
  bgmOn: boolean
  sfxOn: boolean
  crtOn: boolean
  onToggleBgm: () => void
  onToggleSfx: () => void
  onToggleCrt: () => void
  className?: string
}

const controlClass =
  'pixel-hover focus-pixel min-w-0 whitespace-nowrap border-2 border-border-pixel px-3 py-2 font-label text-label-md shadow-pixel-sm'

export function CardControls({
  bgmOn,
  sfxOn,
  crtOn,
  onToggleBgm,
  onToggleSfx,
  onToggleCrt,
  className = '',
}: CardControlsProps) {
  return (
    <div className={`flex min-w-0 flex-wrap gap-2 ${className}`}>
      <button
        type="button"
        aria-pressed={bgmOn}
        onClick={onToggleBgm}
        className={`${controlClass} ${bgmOn ? 'bg-secondary text-on-secondary' : 'bg-surface-elevated text-on-surface-elevated'}`}
      >
        {bgmOn ? CARD.controls.bgmOn : CARD.controls.bgmOff}
      </button>
      <button
        type="button"
        aria-pressed={sfxOn}
        onClick={onToggleSfx}
        className={`${controlClass} ${sfxOn ? 'bg-secondary text-on-secondary' : 'bg-surface-elevated text-on-surface-elevated'}`}
      >
        {sfxOn ? CARD.controls.sfxOn : CARD.controls.sfxOff}
      </button>
      <button
        type="button"
        aria-pressed={crtOn}
        onClick={onToggleCrt}
        className={`${controlClass} ${crtOn ? 'bg-primary text-on-primary' : 'bg-surface-elevated text-on-surface-elevated'}`}
      >
        {crtOn ? CARD.controls.crtOn : CARD.controls.crtOff}
      </button>
    </div>
  )
}
