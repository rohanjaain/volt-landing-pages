import { Redis as UpstashRedis } from "@upstash/redis";
import Redis from "ioredis";

// Demo landing pages for fallback mode
const DEMO_PAGES: Record<string, string> = {
  "ai-agents": "https://v0-ai-agents-landing.vercel.app",
  "pricing": "https://v0-pricing-page.vercel.app",
  "enterprise": "https://v0-enterprise-demo.vercel.app",
};

// In-memory store for demo mode
const memoryStore = new Map<string, string>();
Object.entries(DEMO_PAGES).forEach(([slug, url]) => {
  memoryStore.set(`lp:${slug}`, url);
});

// Determine which Redis mode to use
const hasLocalRedis = !!process.env.REDIS_URL;
// Support both Vercel KV naming (UPSTASH_KV_*) and direct Upstash naming (UPSTASH_REDIS_*)
const upstashUrl = process.env.UPSTASH_KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const hasUpstash = !!(upstashUrl && upstashToken);

type RedisMode = "local" | "upstash" | "memory";
const mode: RedisMode = hasLocalRedis ? "local" : hasUpstash ? "upstash" : "memory";

// Local Redis client (ioredis)
let localRedis: Redis | null = null;
if (mode === "local") {
  localRedis = new Redis(process.env.REDIS_URL!);
}

// Upstash Redis client (HTTP-based)
let upstashRedis: UpstashRedis | null = null;
if (mode === "upstash") {
  upstashRedis = new UpstashRedis({
    url: upstashUrl!,
    token: upstashToken!,
  });
}

export const kv = {
  async get<T = string>(key: string): Promise<T | null> {
    if (mode === "local") {
      const value = await localRedis!.get(key);
      return value as T | null;
    }
    if (mode === "upstash") {
      return upstashRedis!.get<T>(key);
    }
    return (memoryStore.get(key) as T) ?? null;
  },

  async set(key: string, value: string): Promise<void> {
    if (mode === "local") {
      await localRedis!.set(key, value);
      return;
    }
    if (mode === "upstash") {
      await upstashRedis!.set(key, value);
      return;
    }
    memoryStore.set(key, value);
  },

  async del(key: string): Promise<void> {
    if (mode === "local") {
      await localRedis!.del(key);
      return;
    }
    if (mode === "upstash") {
      await upstashRedis!.del(key);
      return;
    }
    memoryStore.delete(key);
  },

  async keys(pattern: string): Promise<string[]> {
    if (mode === "local") {
      return localRedis!.keys(pattern);
    }
    if (mode === "upstash") {
      return upstashRedis!.keys(pattern);
    }
    const prefix = pattern.replace("*", "");
    return Array.from(memoryStore.keys()).filter((k) => k.startsWith(prefix));
  },

  mode,
  isDemoMode: mode === "memory",
};
