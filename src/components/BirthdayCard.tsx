import { useState } from 'react'
import { CARD, CARD_TABS, type TabId } from '../data/card'
import { chiptune } from '../utils/chiptune'
import { CardControls, type CardControlsProps } from './CardControls'
import { CouponsTab } from './CouponsTab'
import { GalleryTab } from './GalleryTab'
import { LetterTab } from './LetterTab'
import { NotesTab } from './NotesTab'

interface BirthdayCardProps extends CardControlsProps {
  claimedIds: string[]
  onToggleClaim: (id: string) => void
}

export function BirthdayCard({ claimedIds, onToggleClaim, ...controls }: BirthdayCardProps) {
  const [activeTab, setActiveTab] = useState<TabId>('surat')

  const selectTab = (id: TabId) => {
    if (id === activeTab) return
    setActiveTab(id)
    chiptune.playTab()
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl min-w-0 flex-col px-3 py-4 sm:px-4 sm:py-6 md:px-6 md:py-10">
      <section className="w-full min-w-0 border-4 border-border-pixel bg-surface shadow-pixel">
        <header className="pixel-decor-divider flex min-w-0 flex-col gap-5 border-b-4 border-border-pixel p-4 sm:p-5 md:flex-row md:items-start md:justify-between md:p-8">
          <div className="min-w-0">
            <p className="font-label text-label-md uppercase text-secondary">
              {CARD.recipient} // {CARD.level}
            </p>
            <h1 className="mt-2 break-words font-headline text-headline-md text-on-surface md:text-headline-lg">
              {CARD.cardHeader.title}
            </h1>
            <p className="mt-2 max-w-2xl break-words font-body text-body-md text-muted">
              {CARD.cardHeader.subtitle}
            </p>
          </div>
          <CardControls {...controls} className="min-w-0 md:justify-end" />
        </header>

        <nav
          role="tablist"
          aria-label={CARD.cardHeader.tabHint}
          className="grid min-w-0 grid-cols-2 border-b-4 border-border-pixel bg-surface-elevated md:grid-cols-4"
        >
          {CARD_TABS.map((tab) => {
            const active = tab.id === activeTab
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active}
                aria-controls={`panel-${tab.id}`}
                onClick={() => selectTab(tab.id)}
                className={`focus-pixel min-w-0 break-words border-b-2 border-r-2 border-border-pixel px-2 py-4 font-label text-label-md last:border-r-0 md:border-b-0 md:px-3 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-elevated text-on-surface-elevated hover:bg-background'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </nav>

        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="min-w-0 p-4 sm:p-5 md:p-8"
        >
          {activeTab === 'surat' && <LetterTab />}
          {activeTab === 'galeri' && <GalleryTab />}
          {activeTab === 'catatan' && <NotesTab />}
          {activeTab === 'kupon' && (
            <CouponsTab claimedIds={claimedIds} onToggleClaim={onToggleClaim} />
          )}
        </div>
      </section>

      <footer className="mt-6 text-center">
        <p className="font-mono text-stat-mono uppercase text-muted">{CARD.footer}</p>
      </footer>
    </main>
  )
}
