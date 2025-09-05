import { LANGUAGES } from "./languages/languages";
import type { TranslatorConfig, CsvConfig } from './types/types';

interface CLIArgs {
  lang?: string;
  input?: string;
  output?: string;
  model?: string;
  concurrency?: string;
  retries?: string;
  timeout?: string;
  [key: string]: string | undefined;
}

// Parse CLI arguments
const parseArgs = (): CLIArgs => {
  return process.argv.slice(2).reduce<CLIArgs>((acc, cur) => {
    const [key, value] = cur.split("=");
    if (key?.startsWith("--") && value) {
      acc[key.slice(2)] = value;
    }
    return acc;
  }, {});
};

const args = parseArgs();

// Validate language
const validateLanguage = (lang?: string): string => {
  if (!lang || !(lang in LANGUAGES)) {
    console.error("❌ Idioma inválido ou não informado. Use um dos seguintes códigos:");
    console.table(LANGUAGES);
    process.exit(1);
  }
  return lang;
};

// Parse number with default
const parseNumber = (value: string | undefined, defaultValue: number): number => {
  if (!value) return defaultValue;
  const num = parseInt(value, 10);
  return isNaN(num) ? defaultValue : num;
};

const language = validateLanguage(args.lang);

// Translator configuration
export const translatorConfig: TranslatorConfig = {
  model: args.model || "mistral",
  language,
  concurrency: parseNumber(args.concurrency, 5),
  retries: parseNumber(args.retries, 3),
  timeout: parseNumber(args.timeout, 60000),
};

// CSV configuration
export const csvConfig: CsvConfig = {
  inputPath: args.input || "../input/input.csv",
  outputPath: args.output || `../results/${language}.csv`,
  columnsToTranslate: [
    "Title",
    "Body HTML",
    "Metafield: custom.product_details [rich_text_field]",
    "Metafield: custom.namehighlight [single_line_text_field]",
  ],
};

// Re-export as combined config for backward compatibility
export const config = {
  ...translatorConfig,
  ...csvConfig,
};
