// Enhanced in-memory cache with TTL and LRU eviction support
interface CacheEntry<V> {
  value: V;
  timestamp: number;
  accessCount: number;
}

export class SimpleCache<K, V> {
  private store = new Map<K, CacheEntry<V>>();
  private maxSize: number;
  private ttl: number; // milliseconds

  constructor(maxSize: number = 1000, ttlMs: number = 0) {
    this.maxSize = maxSize;
    this.ttl = ttlMs;
  }

  get(key: K): V | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    
    // Check TTL if enabled
    if (this.ttl > 0 && Date.now() - entry.timestamp > this.ttl) {
      this.store.delete(key);
      return undefined;
    }
    
    // Update access count for LRU
    entry.accessCount++;
    return entry.value;
  }

  set(key: K, value: V): void {
    // Evict if at capacity
    if (this.store.size >= this.maxSize && !this.store.has(key)) {
      this.evictLRU();
    }
    
    this.store.set(key, {
      value,
      timestamp: Date.now(),
      accessCount: 1,
    });
  }

  memo(key: K, producer: () => V): V {
    const cached = this.get(key);
    if (cached !== undefined) return cached;
    
    const value = producer();
    this.set(key, value);
    return value;
  }

  clear(): void {
    this.store.clear();
  }

  size(): number {
    return this.store.size;
  }

  private evictLRU(): void {
    let lruKey: K | undefined;
    let minAccess = Infinity;
    let oldestTime = Infinity;
    
    for (const [key, entry] of this.store.entries()) {
      if (entry.accessCount < minAccess || 
          (entry.accessCount === minAccess && entry.timestamp < oldestTime)) {
        lruKey = key;
        minAccess = entry.accessCount;
        oldestTime = entry.timestamp;
      }
    }
    
    if (lruKey !== undefined) {
      this.store.delete(lruKey);
    }
  }
}

// Global cache instances for common use cases
export const amortizationCache = new SimpleCache<string, any>(500, 1000 * 60 * 15); // 15min TTL
export const calculationCache = new SimpleCache<string, any>(1000, 1000 * 60 * 5);  // 5min TTL
