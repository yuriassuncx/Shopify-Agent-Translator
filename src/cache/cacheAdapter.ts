/**
 * Interface para adapters de cache
 */
export interface CacheAdapter<T = string> {
  get(key: string): Promise<T | null>;
  set(key: string, value: T): Promise<void>;
  has(key: string): Promise<boolean>;
  getAll(): Promise<Record<string, T>>;
  flush(): Promise<void>;
}

/**
 * Factory para criar uma instância de cache
 */
export function createCache<T = string>(adapter: CacheAdapter<T>): CacheAdapter<T> {
  return adapter;
}
