import pRetry from 'p-retry';
import { config } from '../config';

export interface ApiResponse {
  message?: {
    content: string;
  };
}

export class ApiService {
  private readonly baseUrl: string;
  
  constructor(baseUrl = 'http://localhost:11434/api/chat') {
    this.baseUrl = baseUrl;
  }

  /**
   * Chama a API Ollama com retry em caso de falhas
   */
  async callApi<T>(prompt: string, retries = 3): Promise<T> {
    return pRetry(
      async () => {
        const response = await fetch(this.baseUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: config.model,
            messages: [{ role: 'user', content: prompt }],
            stream: false,
          }),
        });

        if (!response.ok) {
          const errorBody = await response.text().catch(() => 'No error body');
          throw new Error(`API error (${response.status}): ${errorBody}`);
        }

        return await response.json() as T;
      },
      {
        retries,
        onFailedAttempt: error => {
          const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
          console.warn(
            `Tentativa falhou (${(error as any).attemptNumber || 1}/${retries + 1}): ${errorMessage}. ` +
            `Próxima tentativa em ${Math.round((error as any).retriesLeft || 1) * 2}s...`
          );
        },
        factor: 2,
        minTimeout: 1000,
        maxTimeout: 10000,
      }
    );
  }
}

export const apiService = new ApiService();
