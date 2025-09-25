import type Redis from 'ioredis'

let client: Redis | null = null
let isReady = false

export async function getRedis() {
  if (client) return client
  const url = process.env.REDIS_URL
  if (!url) return null
  try {
    const { default: IORedis } = await import('ioredis')
    client = new IORedis(url, {
      lazyConnect: true,
      maxRetriesPerRequest: 2,
      enableOfflineQueue: false,
    }) as unknown as Redis
    await (client as any).connect?.().catch(() => {})
    isReady = true
    return client
  } catch (e) {
    console.warn('Redis not available:', e)
    return null
  }
}

export async function cacheGet<T = unknown>(key: string): Promise<T | null> {
  const redis = await getRedis()
  if (!redis || !isReady) return null
  try {
    const raw = await (redis as any).get(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export async function cacheSet(key: string, value: unknown, ttlSeconds = 300) {
  const redis = await getRedis()
  if (!redis || !isReady) return
  try {
    await (redis as any).set(key, JSON.stringify(value), 'EX', ttlSeconds)
  } catch {
    // ignore
  }
}

