// Google Gemini streaming client

export async function* streamGemini(
  messages: { role: 'user' | 'assistant'; content: string }[],
  apiKey: string,
  model = 'gemini-2.0-flash'
): AsyncGenerator<{ text: string; done: boolean }> {
  // Convert to Gemini content format
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }))

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents }),
    }
  )

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Gemini API error ${response.status}: ${err}`)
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
      try {
        const parsed = JSON.parse(data)
        const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text
        if (text) yield { text, done: false }
      } catch { /* skip malformed */ }
    }
  }
  yield { text: '', done: true }
}
