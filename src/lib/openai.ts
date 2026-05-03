// OpenAI / Codex streaming client

export async function* streamOpenAI(
  messages: { role: 'user' | 'assistant'; content: string }[],
  apiKey: string,
  model = 'gpt-4o'
): AsyncGenerator<{ text: string; done: boolean }> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`OpenAI API error ${response.status}: ${err}`)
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
        const text = parsed?.choices?.[0]?.delta?.content
        if (text) yield { text, done: false }
      } catch { /* skip */ }
    }
  }
  yield { text: '', done: true }
}
