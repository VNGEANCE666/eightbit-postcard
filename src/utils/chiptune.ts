type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext }

class ChiptuneSynth {
  private ctx: AudioContext | null = null
  private bgmAudio: HTMLAudioElement | null = null
  private bgmActive = false
  private bgmTimer: number | null = null
  private noteIndex = 0
  private sfxEnabled = true
  private readonly melody = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33]
  private readonly bgmSources = ['/audio/bgm.mp3']

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext ?? (window as AudioWindow).webkitAudioContext
        if (!AudioCtx) return null
        this.ctx = new AudioCtx()
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume()
      return this.ctx
    } catch {
      return null
    }
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled
  }

  public playTone(
    freq: number,
    durationSec = 0.1,
    type: OscillatorType = 'square',
    volume = 0.04,
  ): void {
    const ctx = this.ensureContext()
    if (!ctx) return

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + durationSec)
  }

  private sequence(notes: Array<[number, number]>, gapMs: number): void {
    notes.forEach(([freq, duration], index) => {
      window.setTimeout(() => {
        if (this.sfxEnabled) this.playTone(freq, duration)
      }, index * gapMs)
    })
  }

  public playClick(): void {
    if (!this.sfxEnabled) return
    this.playTone(440, 0.05, 'square', 0.03)
  }

  public playOpen(): void {
    if (!this.sfxEnabled) return
    this.sequence(
      [
        [392.0, 0.09],
        [523.25, 0.09],
        [659.25, 0.09],
        [783.99, 0.22],
      ],
      90,
    )
  }

  public playTab(): void {
    if (!this.sfxEnabled) return
    this.playTone(659.25, 0.06, 'square', 0.03)
  }

  public playFlip(): void {
    if (!this.sfxEnabled) return
    this.sequence(
      [
        [440.0, 0.06],
        [880.0, 0.1],
      ],
      70,
    )
  }

  public playReplay(): void {
    if (!this.sfxEnabled) return
    this.sequence(
      [
        [523.25, 0.07],
        [659.25, 0.07],
        [783.99, 0.16],
      ],
      70,
    )
  }

  public playClaim(): void {
    if (!this.sfxEnabled) return
    this.sequence(
      [
        [880.0, 0.08],
        [1174.66, 0.14],
      ],
      80,
    )
  }

  private stopFallbackBgm(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer)
      this.bgmTimer = null
    }
  }

  private startFallbackBgm(): void {
    this.stopFallbackBgm()
    this.noteIndex = 0
    this.bgmTimer = window.setInterval(() => {
      const freq = this.melody[this.noteIndex % this.melody.length]
      this.playTone(freq, 0.16, 'square', 0.025)
      this.noteIndex += 1
    }, 240)
  }

  private tryBgmSource(index: number): void {
    if (index >= this.bgmSources.length) {
      this.startFallbackBgm()
      return
    }

    const audio = new Audio()
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.45
    audio.src = this.bgmSources[index]

    const onError = () => {
      audio.removeEventListener('canplay', onCanPlay)
      if (!this.bgmActive || this.bgmAudio !== audio) return
      this.bgmAudio = null
      this.tryBgmSource(index + 1)
    }
    const onCanPlay = () => {
      audio.removeEventListener('error', onError)
      if (!this.bgmActive || this.bgmAudio !== audio) return
      void audio.play().catch(() => {
        if (!this.bgmActive || this.bgmAudio !== audio) return
        this.bgmAudio = null
        this.startFallbackBgm()
      })
    }

    audio.addEventListener('error', onError, { once: true })
    audio.addEventListener('canplay', onCanPlay, { once: true })
    this.bgmAudio = audio
    audio.load()
  }

  public toggleBgm(active: boolean): void {
    this.bgmActive = active
    this.stopFallbackBgm()

    if (this.bgmAudio) {
      this.bgmAudio.pause()
      this.bgmAudio.currentTime = 0
      this.bgmAudio = null
    }

    if (!active) return
    this.tryBgmSource(0)
  }

  public stop(): void {
    this.toggleBgm(false)
  }
}

export const chiptune = new ChiptuneSynth()
