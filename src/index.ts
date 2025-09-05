import { readCSV, writeCSV } from "./csv/csvExporter";
import { config } from "./config";
import { translateText } from "./translation/translator";
import { translationCache } from "./cache/index";
import { ProgressTracker } from "./utils/progress";
import type { CsvRow } from "./types/types";

/**
 * Traduz uma linha do CSV
 */
async function processRow(row: CsvRow, index: number): Promise<boolean> {
  if (!row) return false;
  
  let modified = false;
  
  for (const col of config.columnsToTranslate) {
    const original = row[col];
    if (original) {
      try {
        const translated = await translateText(original);
        if (translated !== original) {
          row[col] = translated;
          modified = true;
        }
      } catch (e) {
        console.warn(`⚠️ Erro na linha ${index + 1}, coluna "${col}":`, e);
      }
    }
  }
  
  return modified;
}

async function main() {
  console.log("🔄 Lendo CSV de entrada em:", config.inputPath);
  console.log(`🌐 Idioma de destino: ${config.language}`);
  console.log(`🤖 Modelo: ${config.model}`);
  console.log(`⚙️ Concorrência: ${config.concurrency}`);
  
  const data = readCSV(config.inputPath);
  console.log(`📝 Total de linhas para processar: ${data.length}`);

  // Tradução com processamento paralelo e progresso
  await ProgressTracker.runWithProgress(
    data,
    async (row, index) => {
      if (!row) return;
      await processRow(row, index);
    },
    {
      showSpinner: true,
      showETA: true,
      showErrors: true
    }
  );

  // Salva o resultado final
  writeCSV(config.outputPath, data);
  console.log("✅ Tradução finalizada. Arquivo salvo em:", config.outputPath);
  
  // Garante que o cache foi salvo
  await translationCache.flush();
  console.log("💾 Cache salvo com sucesso");
}

main().catch((e) => {
  console.error("❌ Erro inesperado:", e);
  translationCache.flush().catch(() => {}); // Tenta salvar o cache antes de encerrar
  process.exit(1);
});
