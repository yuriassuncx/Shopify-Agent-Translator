import fs from 'fs';
import path from 'path';
import type { CacheAdapter } from './cacheAdapter';

/**
 * Implementação de cache baseado em arquivo JSON
 */
export class FileCache<T = string> implements CacheAdapter<T> {
  private cache: Record<string, T> = {};
  private filePath: string;
  private dirty = false;
  private debounceTimer: NodeJS.Timeout | null = null;
  private debounceTime: number;

  constructor(filePath: string, debounceTimeMs = 1000) {
    this.filePath = filePath;
    this.debounceTime = debounceTimeMs;
    this.load();
    
    // Garante que o cache seja salvo antes da aplicação encerrar
    process.on('beforeExit', () => this.flush());
    process.on('SIGINT', () => {
      this.flush();
      process.exit(0);
    });
  }

  private load(): void {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        this.cache = JSON.parse(raw);
      } else {
        // Garante que o diretório existe
        const dir = path.dirname(this.filePath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        
        // Inicializa o cache como vazio
        this.cache = {};
        
        // Cria o arquivo se não existir
        fs.writeFileSync(this.filePath, JSON.stringify(this.cache, null, 2), 'utf-8');
      }
    } catch (e) {
      console.warn(`⚠️ Não foi possível carregar o cache de ${this.filePath}:`, e);
      this.cache = {};
    }
  }

  async get(key: string): Promise<T | null> {
    return this.cache[key] || null;
  }

  async has(key: string): Promise<boolean> {
    return key in this.cache;
  }

  async set(key: string, value: T): Promise<void> {
    this.cache[key] = value;
    this.dirty = true;
    
    // Debounce para evitar muitas escritas em disco
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    
    this.debounceTimer = setTimeout(() => {
      this.save();
      this.debounceTimer = null;
    }, this.debounceTime);
  }

  async getAll(): Promise<Record<string, T>> {
    return { ...this.cache };
  }
  
  private save(): void {
    if (!this.dirty) return;
    
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(this.cache, null, 2), 'utf-8');
      this.dirty = false;
    } catch (e) {
      console.error(`❌ Erro ao salvar cache em ${this.filePath}:`, e);
    }
  }
  
  async flush(): Promise<void> {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.save();
  }
}
