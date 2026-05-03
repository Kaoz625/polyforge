import { useState } from 'react'

export default function StitchPreview() {
  const [url, setUrl] = useState('')
  const [loaded, setLoaded] = useState('')

  function load() {
    if (url.trim()) setLoaded(url.trim())
  }

  return (
    <div className="flex flex-col h-full">
      {/* URL bar */}
      <div className="flex gap-2 items-center px-4 py-3 border-b border-zinc-800 shrink-0 bg-zinc-900">
        <span className="text-xs text-zinc-600 shrink-0">Stitch / URL</span>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          placeholder="Paste .stitch/designs/index.html path or any URL"
          className="input-field"
        />
        <button onClick={load} className="btn-primary shrink-0">Load</button>
      </div>

      {/* Preview */}
      <div className="flex-1 bg-white overflow-hidden">
        {loaded ? (
          <iframe
            src={loaded}
            className="w-full h-full border-0"
            title="Stitch Design Preview"
            sandbox="allow-scripts allow-same-origin"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full bg-zinc-950 text-zinc-600 gap-3">
            <span className="text-5xl">◫</span>
            <p className="text-sm">Paste a Stitch design HTML path above to preview it</p>
            <p className="text-xs text-zinc-700">Example: <code className="font-mono">.stitch/designs/index.html</code></p>
          </div>
        )}
      </div>
    </div>
  )
}
