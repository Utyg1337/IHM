/** Короткие ненавязчивые звуки Блица на Web Audio API — без внешних файлов. */

type Tone = {
  frequency: number
  duration: number
  delay: number
  type: OscillatorType
  volume: number
}

let audioContext: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (audioContext) return audioContext

  try {
    audioContext = new window.AudioContext()
    return audioContext
  } catch {
    return null
  }
}

function playTones(tones: Tone[]) {
  const context = getContext()
  if (!context) return

  if (context.state === 'suspended') {
    void context.resume().catch(() => undefined)
  }

  const start = context.currentTime

  for (const tone of tones) {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    const toneStart = start + tone.delay
    const toneEnd = toneStart + tone.duration

    oscillator.type = tone.type
    oscillator.frequency.setValueAtTime(tone.frequency, toneStart)

    gain.gain.setValueAtTime(0.0001, toneStart)
    gain.gain.linearRampToValueAtTime(tone.volume, toneStart + 0.018)
    gain.gain.exponentialRampToValueAtTime(0.0001, toneEnd)

    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(toneStart)
    oscillator.stop(toneEnd + 0.02)
  }
}

export function playCorrectSound() {
  playTones([
    { frequency: 620, duration: 0.11, delay: 0, type: 'sine', volume: 0.06 },
    { frequency: 930, duration: 0.16, delay: 0.1, type: 'sine', volume: 0.055 },
  ])
}

export function playWrongSound() {
  playTones([
    { frequency: 220, duration: 0.16, delay: 0, type: 'triangle', volume: 0.055 },
    { frequency: 155, duration: 0.22, delay: 0.13, type: 'triangle', volume: 0.05 },
  ])
}
