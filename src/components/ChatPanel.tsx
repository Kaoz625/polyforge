import { useState, useRef, useEffect } from 'react'
import ModelSelector, { type Provider, PROVIDERS } from './ModelSelector'
import { streamClaude } from '../lib/claude'
import { streamGemini } from '../lib/gemini'
import { streamOpenAI } from '../lib/openai'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  provider: Provider
}

interface Props {
  externalPrompt: string
  onPromptConsumed: () => void
}

function getKeys() {
  try { return JSON.parse(localStorage.getItem('polyforge:keys') ?? '{}') }
  catch { return {} }
}

export default function ChatPanel({ externalPrompt, onPromptConsumed }: Props) {
  const [provider, setProvider] = useState<Provider>('claude')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (externalPrompt) {
      setInput(externalPrompt)
      onPromptConsumed()
      inputRef.current?.focus()
    }
  }, [externalPrompt, onPromptConsumed])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send() {
    const text = input.trim()
    if (!text || streaming) return

    const keys = getKeys()
    const keyMap: Record<Provider, string> = {
      claude: keys.claude ?? '',
      gemini: keys.gemini ?? '',
      openai: keys.openai ?? '',
    }
    const apiKey = keyMap[provider]
    if (!apiKey) {
      alert(`No API key set for ${provider}. Go to the API Keys tab to add one.`)
      return
    }

    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: text, provider }
    const assistantMsg: Message = { id: crypto.randomUUID(), role: 'assistant', content: '', provider }

    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setInput('')
    setStreaming(true)

    const history = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }))

    try {
      const streamers: Record<Provider, () => AsyncGenerator<{ text: string; done: boolean }>> = {
        claude: () => streamClaude(history, apiKey),
        gemini: () => streamGemini(history, apiKey),
        openai: () => streamOpenAI(history, apiKey),
      }

      for await (const chunk of streamers[provider]()) {
        if (chunk.done) break
        setMessages((prev) =>
          prev.map((m) => m.id === assistantMsg.id ? { ...m, content: m.content + chunk.text } : m)
        )
      }
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? { ...m, content: `Error: ${err instanceof Error ? err.message : String(err)}` }
            : m
        )
      )
    } finally {
      setStreaming(false)
    }
  }

  const providerInfo = PROVIDERS.find((p) => p.id === provider)!

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 shrink-0">
        <ModelSelector active={provider} onChange={setProvider} />
        <button
          onClick={() => setMessages([])}
          className="btn-ghost text-xs"
        >
          Clear
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600 gap-2">
            <span className="text-4xl">⬡</span>
            <p className="text-sm">Ask anything — or speak with the mic button below</p>
          </div>
        )}
        {messages.map((msg) => {
          const pInfo = PROVIDERS.find((p) => p.id === msg.provider)!
          return (
            <div key={msg.id} className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              {msg.role === 'assistant' && (
                <span className={pInfo.badgeClass}>{pInfo.label}</span>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-blue-500 text-white rounded-tr-sm'
                    : 'bg-zinc-800 text-zinc-100 rounded-tl-sm'
                }`}
              >
                {msg.content || (streaming && msg.role === 'assistant' ? (
                  <span className="inline-flex gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:300ms]" />
                  </span>
                ) : '')}
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-zinc-800 shrink-0">
        <div className="flex gap-2 items-end bg-zinc-800 rounded-xl px-3 py-2 border border-zinc-700 focus-within:border-blue-500 transition-colors">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            placeholder={`Message ${providerInfo.label}...`}
            rows={1}
            className="flex-1 bg-transparent text-zinc-100 placeholder-zinc-500 text-sm resize-none focus:outline-none max-h-40 overflow-y-auto"
            style={{ field_sizing: 'content' } as React.CSSProperties}
          />
          <button
            onClick={send}
            disabled={!input.trim() || streaming}
            className="shrink-0 w-8 h-8 flex items-center justify-center bg-blue-500 hover:bg-blue-600 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-lg transition-colors"
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}
