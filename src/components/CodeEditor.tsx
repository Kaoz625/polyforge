import { useState } from 'react'
import Editor from '@monaco-editor/react'

interface FileTab {
  name: string
  content: string
  language: string
}

const DEFAULT_FILES: FileTab[] = [
  {
    name: 'index.ts',
    content: '// Start coding here\nconsole.log("PolyForge")\n',
    language: 'typescript',
  },
]

function detectLanguage(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase()
  const map: Record<string, string> = {
    ts: 'typescript', tsx: 'typescriptreact', js: 'javascript', jsx: 'javascriptreact',
    py: 'python', rs: 'rust', go: 'go', json: 'json', md: 'markdown',
    css: 'css', html: 'html', sh: 'shell', yaml: 'yaml', yml: 'yaml',
  }
  return map[ext ?? ''] ?? 'plaintext'
}

export default function CodeEditor() {
  const [files, setFiles] = useState<FileTab[]>(DEFAULT_FILES)
  const [activeIndex, setActiveIndex] = useState(0)
  const [newFileName, setNewFileName] = useState('')
  const [showNewFile, setShowNewFile] = useState(false)

  const active = files[activeIndex]

  function updateContent(value: string | undefined) {
    setFiles((prev) => prev.map((f, i) => i === activeIndex ? { ...f, content: value ?? '' } : f))
  }

  function addFile() {
    if (!newFileName.trim()) return
    const file: FileTab = {
      name: newFileName.trim(),
      content: '',
      language: detectLanguage(newFileName.trim()),
    }
    setFiles((prev) => [...prev, file])
    setActiveIndex(files.length)
    setNewFileName('')
    setShowNewFile(false)
  }

  return (
    <div className="flex flex-col h-full">
      {/* File tabs */}
      <div className="flex items-center gap-0 border-b border-zinc-800 overflow-x-auto shrink-0 bg-zinc-900">
        {files.map((f, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`px-4 py-2.5 text-sm font-mono whitespace-nowrap border-r border-zinc-800 transition-colors ${
              i === activeIndex
                ? 'bg-zinc-950 text-zinc-100 border-b-2 border-b-blue-500'
                : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            {f.name}
          </button>
        ))}
        {showNewFile ? (
          <div className="flex items-center gap-1 px-2">
            <input
              autoFocus
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') addFile(); if (e.key === 'Escape') setShowNewFile(false) }}
              placeholder="filename.ts"
              className="bg-zinc-800 text-zinc-100 text-sm font-mono px-2 py-1 rounded border border-zinc-600 focus:outline-none focus:border-blue-500 w-32"
            />
          </div>
        ) : (
          <button onClick={() => setShowNewFile(true)} className="px-3 py-2 text-zinc-600 hover:text-zinc-400 text-lg">+</button>
        )}
      </div>

      {/* Monaco editor */}
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          language={active.language}
          value={active.content}
          onChange={updateContent}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'Geist Mono', monospace",
            minimap: { enabled: false },
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            lineNumbers: 'on',
            renderLineHighlight: 'gutter',
            smoothScrolling: true,
          }}
        />
      </div>
    </div>
  )
}
