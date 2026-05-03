// Neon DB via Drizzle — session persistence
// Falls back to localStorage when DATABASE_URL is not set (dev mode)

import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

const dbUrl = import.meta.env.VITE_DATABASE_URL

export const db = dbUrl ? drizzle(neon(dbUrl), { schema }) : null

export async function saveMessage(
  sessionId: string,
  role: 'user' | 'assistant',
  content: string,
  model: string
) {
  if (!db) {
    // localStorage fallback
    const key = `polyforge:session:${sessionId}`
    const existing = JSON.parse(localStorage.getItem(key) ?? '[]')
    existing.push({ role, content, model, createdAt: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(existing))
    return
  }
  await db.insert(schema.messages).values({ sessionId, role, content, model })
}

export function loadLocalMessages(sessionId: string) {
  const key = `polyforge:session:${sessionId}`
  return JSON.parse(localStorage.getItem(key) ?? '[]')
}
