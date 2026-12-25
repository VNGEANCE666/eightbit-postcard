import { useEffect, useState } from 'react'
import { BirthdayCard } from './components/BirthdayCard'
import { CardCover } from './components/CardCover'
import { OpeningDecor } from './components/OpeningDecor'
import { chiptune } from './utils/chiptune'
import { usePersistentState } from './utils/storage'

function App() {
  const [bgmOn, setBgmOn] = useState(false)
  const [sfxOn, setSfxOn] = useState(true)
  const [crtOn, setCrtOn] = useState(false)
  const [cardOpen, setCardOpen] = useState(false)
  const [claimedIds, setClaimedIds] = usePersistentState<string[]>('farida-lv23:claimed', [])

  useEffect(() => {
    chiptune.setSfxEnabled(sfxOn)
  }, [sfxOn])

  useEffect(() => {
    chiptune.toggleBgm(bgmOn)
  }, [bgmOn])

  useEffect(() => () => chiptune.stop(), [])

  const toggleBgm = () => setBgmOn((current) => !current)

  const toggleSfx = () => setSfxOn((current) => !current)

  const toggleCrt = () => {
    setCrtOn((current) => !current)
    chiptune.playClick()
  }

  const openCard = () => {
    setCardOpen(true)
    chiptune.playOpen()
  }

  const toggleClaim = (id: string) => {
    setClaimedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const controls = {
    bgmOn,
    sfxOn,
    crtOn,
    onToggleBgm: toggleBgm,
    onToggleSfx: toggleSfx,
    onToggleCrt: toggleCrt,
  }

  return (
    <div className="pixel-decor-dots min-h-screen w-full max-w-full overflow-x-clip bg-background text-on-background">
      <OpeningDecor key={cardOpen ? 'card' : 'cover'} />
      {crtOn && (
        <div className="scanlines pointer-events-none fixed inset-0 z-50" aria-hidden="true" />
      )}

      {cardOpen ? (
        <BirthdayCard
          {...controls}
          claimedIds={claimedIds}
          onToggleClaim={toggleClaim}
        />
      ) : (
        <CardCover {...controls} onOpen={openCard} />
      )}
    </div>
  )
}

export default App
