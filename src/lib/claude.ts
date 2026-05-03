// Anthropic streaming client — uses fetch directly to avoid Node.js SDK issues in browser

export interface StreamChunk {
  text: string
  done: boolean
}

export async function* streamClaude(
  messages: { role: 'user' | 'assistant'; content: string }[],
  apiKey: string,
  model = 'claude-sonnet-4-6'
): AsyncGenerator<StreamChunk> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'prompt-caching-2024-07-31',
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      stream: true,
      messages,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Anthropic API error ${response.status}: ${err}`)
  }

  const reader = response.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      if (!line.startsWith('data: ')) continue
      const data = line.slice(6).trim()
      if (data === '[DONE]') { yield { text: '', done: true }; return }
      try {
        const parsed = JSON.parse(data)
        if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
          yield { text: parsed.delta.text, done: false }
        }
      } catch { /* skip malformed lines */ }
    }
  }
  yield { text: '', done: true }
}
