// Web Speech API wrapper — browser-native, zero latency, no backend

export type TranscriptHandler = (text: string, isFinal: boolean) => void

export class VoiceRecognizer {
  private recognition: SpeechRecognition | null = null
  private isListening = false

  get supported(): boolean {
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
  }

  start(onTranscript: TranscriptHandler, onEnd?: () => void): void {
    if (!this.supported) return

    const SR = window.SpeechRecognition ?? window.webkitSpeechRecognition
    this.recognition = new SR()
    this.recognition.continuous = true
    this.recognition.interimResults = true
    this.recognition.lang = 'en-US'

    this.recognition.onresult = (event) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          final += text
        } else {
          interim += text
        }
      }
      if (final) onTranscript(final, true)
      else if (interim) onTranscript(interim, false)
    }

    this.recognition.onend = () => {
      this.isListening = false
      onEnd?.()
    }

    this.recognition.start()
    this.isListening = true
  }

  stop(): void {
    this.recognition?.stop()
    this.isListening = false
  }

  get active(): boolean {
    return this.isListening
  }
}

export const voiceRecognizer = new VoiceRecognizer()
