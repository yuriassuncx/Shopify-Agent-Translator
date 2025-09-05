import fs from "fs";
import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";

export const readCSV = (filePath: string): Record<string, string>[] => {
  const content = fs.readFileSync(filePath, "utf-8");
  return parse(content, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
  });
};

export const writeCSV = (filePath: string, data: Record<string, string>[]) => {
  const csv = stringify(data, {
    header: true,
  });
  fs.writeFileSync(filePath, csv, "utf-8");
};
