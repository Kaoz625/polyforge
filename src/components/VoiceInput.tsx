import { useState, useEffect } from 'react'
import { voiceRecognizer } from '../lib/voice'

interface Props {
  onTranscript: (text: string) => void
}

const STORAGE_KEY = 'polyforge:voice-disclosure-shown'

export default function VoiceInput({ onTranscript }: Props) {
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const [showDisclosure, setShowDisclosure] = useState(false)

  const supported = voiceRecognizer.supported

  function handleToggle() {
    if (!supported) {
      alert('Voice input requires Chrome or Edge. Safari and Firefox do not support Web Speech API.')
      return
    }

    if (!localStorage.getItem(STORAGE_KEY)) {
      setShowDisclosure(true)
      return
    }

    toggle()
  }

  function toggle() {
    if (listening) {
      voiceRecognizer.stop()
      setListening(false)
      setInterim('')
    } else {
      voiceRecognizer.start(
        (text, isFinal) => {
          if (isFinal) {
            onTranscript(text)
            setInterim('')
          } else {
            setInterim(text)
          }
        },
        () => { setListening(false); setInterim('') }
      )
      setListening(true)
    }
  }

  function acceptDisclosure() {
    localStorage.setItem(STORAGE_KEY, 'true')
    setShowDisclosure(false)
    toggle()
  }

  useEffect(() => () => voiceRecognizer.stop(), [])

  return (
    <div className="flex items-center gap-3">
      {/* Disclosure banner */}
      {showDisclosure && (
        <div className="flex-1 flex items-center gap-3 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm">
          <span className="text-zinc-300">
            Voice is processed locally by your browser's Web Speech API — audio is never stored or sent to PolyForge servers.
          </span>
          <button onClick={acceptDisclosure} className="btn-primary shrink-0">Got it</button>
          <button onClick={() => setShowDisclosure(false)} className="btn-ghost shrink-0">Cancel</button>
        </div>
      )}

      {!showDisclosure && (
        <>
          <button
            onClick={handleToggle}
            title={listening ? 'Stop recording' : 'Start voice input'}
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${
              listening
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20 animate-pulse'
                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 border border-zinc-700'
            }`}
          >
            {listening ? '■' : '🎤'}
          </button>
          {interim && (
            <span className="text-sm text-zinc-500 italic truncate max-w-sm">{interim}</span>
          )}
          {!interim && !listening && (
            <span className="text-xs text-zinc-600">Click mic to speak</span>
          )}
        </>
      )}
    </div>
  )
}
