import { CARD } from '../data/card'
import { chiptune } from '../utils/chiptune'

interface CouponsTabProps {
  claimedIds: string[]
  onToggleClaim: (id: string) => void
}

export function CouponsTab({ claimedIds, onToggleClaim }: CouponsTabProps) {
  const claim = (id: string) => {
    if (!claimedIds.includes(id)) chiptune.playClaim()
    onToggleClaim(id)
  }

  return (
    <section className="min-w-0">
      <h2 className="break-words font-headline text-headline-md text-on-surface">
        {CARD.coupons.title}
      </h2>
      <p className="mt-2 break-words font-body text-body-md text-muted">
        {CARD.coupons.subtitle}
      </p>

      <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-3">
        {CARD.coupons.vouchers.map((voucher) => {
          const claimed = claimedIds.includes(voucher.id)
          return (
            <article
              key={voucher.id}
              className="pixel-decor-corners flex min-w-0 flex-col border-4 border-border-pixel bg-surface-elevated p-3 shadow-pixel sm:p-4"
            >
              <p className="font-mono text-stat-mono uppercase text-secondary">{voucher.code}</p>
              <h3 className="mt-3 break-words font-title text-title-sm text-primary">
                {voucher.title}
              </h3>
              <p className="mt-3 flex-1 break-words font-body text-body-md text-on-surface-elevated">
                {voucher.description}
              </p>
              <p className="mt-3 break-words border-t-2 border-dashed border-border-pixel pt-3 font-mono text-stat-mono uppercase text-muted">
                {voucher.terms}
              </p>
              <button
                type="button"
                aria-pressed={claimed}
                onClick={() => claim(voucher.id)}
                className={`pixel-hover focus-pixel mt-4 min-w-0 border-2 border-border-pixel px-3 py-2 font-label text-label-md shadow-pixel-sm sm:w-auto ${
                  claimed
                    ? 'bg-success text-on-success'
                    : 'bg-secondary text-on-secondary'
                }`}
              >
                {claimed ? CARD.coupons.claimedButton : CARD.coupons.claimButton}
              </button>
            </article>
          )
        })}
      </div>

      <p className="mt-5 break-words font-body text-body-md text-muted">
        {CARD.coupons.savedHint}
      </p>
    </section>
  )
}
