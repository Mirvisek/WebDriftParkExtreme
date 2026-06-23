import { db } from './index'
import { settings, news } from './schema'
import { eq } from 'drizzle-orm'

// Fetches a key-value setting with a fallback value if not found
export async function getSetting(key: string, fallback: string): Promise<string> {
  try {
    const res = await db.select().from(settings).where(eq(settings.key, key)).limit(1)
    if (res.length > 0) {
      return res[0].value
    }
    
    // If not found, attempt to insert the fallback value for future requests
    try {
      await db.insert(settings).values({ key, value: fallback }).onDuplicateKeyUpdate({ set: { value: fallback } })
    } catch (insertErr) {
      // In case table doesn't exist yet, ignore
    }
    
    return fallback
  } catch (err) {
    return fallback
  }
}

// Sets a key-value setting
export async function setSetting(key: string, value: string): Promise<void> {
  try {
    await db.insert(settings)
      .values({ key, value })
      .onDuplicateKeyUpdate({ set: { value } })
  } catch (err) {
    console.error(`Błąd zapisu ustawienia ${key}:`, err)
  }
}
