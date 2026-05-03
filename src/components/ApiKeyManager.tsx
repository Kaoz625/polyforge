import { useState } from 'react'
import { PROVIDERS, type Provider } from './ModelSelector'

const STORAGE_KEY = 'polyforge:keys'

function loadKeys(): Record<string, string> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') }
  catch { return {} }
}

function saveKeys(keys: Record<string, string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(keys))
}

export default function ApiKeyManager() {
  const [keys, setKeys] = useState<Record<string, string>>(loadKeys)
  const [reveal, setReveal] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState(false)

  function update(provider: Provider, value: string) {
    setKeys((prev) => ({ ...prev, [provider]: value }))
    setSaved(false)
  }

  function handleSave() {
    saveKeys(keys)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-lg mx-auto space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">API Keys</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Keys are stored in your browser's localStorage only — never sent to any server.
          </p>
        </div>

        <div className="space-y-4">
          {PROVIDERS.map((p) => (
            <div key={p.id} className="panel p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    p.id === 'claude' ? 'bg-orange-400' :
                    p.id === 'gemini' ? 'bg-blue-400' : 'bg-emerald-400'
                  }`} />
                  <span className="text-sm font-medium text-zinc-200">{p.label}</span>
                  <span className="text-xs text-zinc-600 font-mono">{p.model}</span>
                </div>
                {keys[p.id] && (
                  <span className="text-xs text-emerald-500">✓ set</span>
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type={reveal[p.id] ? 'text' : 'password'}
                  value={keys[p.id] ?? ''}
                  onChange={(e) => update(p.id, e.target.value)}
                  placeholder={
                    p.id === 'claude' ? 'sk-ant-...' :
                    p.id === 'gemini' ? 'AIza...' : 'sk-...'
                  }
                  className="input-field font-mono"
                />
                <button
                  onClick={() => setReveal((r) => ({ ...r, [p.id]: !r[p.id] }))}
                  className="btn-ghost px-2 text-xs shrink-0"
                >
                  {reveal[p.id] ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button onClick={handleSave} className="btn-primary w-full">
          {saved ? '✓ Saved' : 'Save Keys'}
        </button>

        <p className="text-xs text-zinc-600 text-center">
          Keys are never logged or sent anywhere. Clear browser data to remove them.
        </p>
      </div>
    </div>
  )
}
