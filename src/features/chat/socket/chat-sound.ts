import { useSyncExternalStore } from 'react'

const KEY = 'pp-admin-chat-sound'
const listeners = new Set<() => void>()
let context: AudioContext | null = null

export function isChatSoundEnabled(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

function setChatSoundEnabled(enabled: boolean) {
  try {
    localStorage.setItem(KEY, enabled ? 'on' : 'off')
  } catch {
    /* storage unavailable: the choice lasts until reload */
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useChatSoundSetting() {
  const enabled = useSyncExternalStore(subscribe, isChatSoundEnabled, () => true)
  return [enabled, setChatSoundEnabled] as const
}

export function playChatSound() {
  try {
    context ??= new AudioContext()
    if (context.state === 'suspended') void context.resume()
    const start = context.currentTime
    ;[660, 880].forEach((frequency, index) => {
      if (!context) return
      const at = start + index * 0.12
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(0.07, at + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.28)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(at)
      oscillator.stop(at + 0.3)
    })
  } catch {
    /* audio unavailable */
  }
}
