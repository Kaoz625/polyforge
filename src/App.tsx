import { useState } from 'react'
import ChatPanel from './components/ChatPanel'
import CodeEditor from './components/CodeEditor'
import VoiceInput from './components/VoiceInput'
import ApiKeyManager from './components/ApiKeyManager'
import StitchPreview from './components/StitchPreview'

type Tab = 'chat' | 'editor' | 'stitch' | 'keys'

const TAB_LABELS: Record<Tab, string> = {
  chat: 'Chat',
  editor: 'Editor',
  stitch: 'Stitch',
  keys: 'API Keys',
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat')
  const [voiceTranscript, setVoiceTranscript] = useState('')

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-blue-400 font-bold text-lg tracking-tight">PolyForge</span>
          <span className="text-xs text-zinc-600 font-mono">tri-model AI IDE</span>
        </div>
        <nav className="flex gap-1">
          {(Object.keys(TAB_LABELS) as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                activeTab === tab
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
              }`}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-hidden">
        {activeTab === 'chat' && (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-hidden">
              <ChatPanel externalPrompt={voiceTranscript} onPromptConsumed={() => setVoiceTranscript('')} />
            </div>
            <div className="shrink-0 border-t border-zinc-800 p-3">
              <VoiceInput onTranscript={setVoiceTranscript} />
            </div>
          </div>
        )}
        {activeTab === 'editor' && <CodeEditor />}
        {activeTab === 'stitch' && <StitchPreview />}
        {activeTab === 'keys' && <ApiKeyManager />}
      </main>
    </div>
  )
}
