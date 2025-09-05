/**
 * Tipo para linhas do CSV
 */
export type CsvRow = Record<string, string>;

/**
 * Opções para o tracker de progresso
 */
export interface ProgressOptions {
  showSpinner: boolean;
  showETA: boolean;
  showErrors: boolean;
}

/**
 * Resultado de uma tradução
 */
export interface TranslationResult {
  original: string;
  translated: string;
  success: boolean;
  error?: Error;
}

/**
 * Configuração do tradutor
 */
export interface TranslatorConfig {
  model: string;
  language: string;
  concurrency: number;
  retries: number;
  timeout: number;
}

/**
 * Configuração para importação/exportação de CSVs
 */
export interface CsvConfig {
  inputPath: string;
  outputPath: string;
  columnsToTranslate: string[];
}
