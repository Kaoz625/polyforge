export type Provider = 'claude' | 'gemini' | 'openai'

export const PROVIDERS: { id: Provider; label: string; model: string; badgeClass: string }[] = [
  { id: 'claude', label: 'Claude', model: 'claude-sonnet-4-6', badgeClass: 'model-badge-claude' },
  { id: 'gemini', label: 'Gemini', model: 'gemini-2.0-flash', badgeClass: 'model-badge-gemini' },
  { id: 'openai', label: 'GPT-4o', model: 'gpt-4o', badgeClass: 'model-badge-openai' },
]

interface Props {
  active: Provider
  onChange: (p: Provider) => void
}

export default function ModelSelector({ active, onChange }: Props) {
  return (
    <div className="flex gap-1 p-1 bg-zinc-800 rounded-lg">
      {PROVIDERS.map((p) => (
        <button
          key={p.id}
          onClick={() => onChange(p.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
            active === p.id
              ? 'bg-zinc-700 text-zinc-100 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <span className={`inline-block w-1.5 h-1.5 rounded-full ${
            p.id === 'claude' ? 'bg-orange-400' :
            p.id === 'gemini' ? 'bg-blue-400' : 'bg-emerald-400'
          }`} />
          {p.label}
        </button>
      ))}
    </div>
  )
}
