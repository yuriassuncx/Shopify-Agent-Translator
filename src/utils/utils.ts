export function sanitizeTranslation(text: string): string {
  let cleaned = text.trim();

  // Remove aspas ao redor se existirem
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }

  // Remove flechas e estruturas do tipo: "original" => "tradução"
  const arrowMatch = cleaned.match(/.*?=>\s*["']?(.*?)["']?$/);
  if (arrowMatch) {
    cleaned = arrowMatch[1] ?? "";
  }

  // Substitui underscores por espaço se não for técnico
  if (!cleaned.includes("SKU") && cleaned.includes("_")) {
    cleaned = cleaned.replace(/_/g, " ");
  }

  return cleaned.trim();
}
