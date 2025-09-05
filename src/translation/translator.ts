import { config } from "../config";
import { translationPrompt } from "./prompts";
import { sanitizeTranslation } from "../utils/utils";
import { translationCache } from "../cache/index";
import { apiService } from "../api/ApiService";
import pTimeout from "p-timeout";
import PQueue from "p-queue";

// Fila de processamento com prioridades e controle de concorrência
const queue = new PQueue({
  concurrency: config.concurrency || 5,
  autoStart: true,
  timeout: config.timeout || 60000
});

/**
 * Traduz um texto usando o serviço de tradução com cache
 */
export const translateText = async (text: string): Promise<string> => {
  if (!text.trim()) return "";

  // Verifica no cache primeiro
  const cached = await translationCache.get(text);
  if (cached) return cached;

  // Coloca na fila de processamento com timeout
  const result = await queue.add(async (): Promise<string> => {
    try {
      const prompt = translationPrompt(text, config.language);
      
      // Adiciona timeout para evitar que solicitações fiquem presas
      const response = await pTimeout(
        apiService.callApi<{ message?: { content: string } }>(prompt, config.retries),
        {
          milliseconds: config.timeout || 60000,
          message: `A tradução para "${text.substring(0, 30)}..." expirou após ${config.timeout / 1000}s`
        }
      );

      if (response.message?.content) {
        const translated = sanitizeTranslation(response.message.content.trim());
        
        // Salva no cache e retorna
        await translationCache.set(text, translated);
        return translated;
      }
      // Garante que sempre retorna uma string
      throw new Error("Resposta inesperada da API Ollama");
    } catch (error) {
      console.error(`Erro na tradução: ${error instanceof Error ? error.message : 'Desconhecido'}`);
      throw error;
    }
  });
  
  return result ?? "";
};
