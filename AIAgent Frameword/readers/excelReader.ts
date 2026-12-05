import { resolve } from 'node:path';
import ExcelJS from 'exceljs';

export type ExcelRow = Readonly<Record<string, string>>;

export async function readExcelRows(
  filePath: string,
  worksheetName: string
): Promise<ExcelRow[]> {
  const absolutePath = resolve(filePath);
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(absolutePath);

  const worksheet = workbook.getWorksheet(worksheetName);
  if (!worksheet) {
    throw new Error(`Worksheet "${worksheetName}" was not found in "${absolutePath}".`);
  }

  const headerRow = worksheet.getRow(1);
  const headers = Array.from({ length: headerRow.cellCount }, (_, index) =>
    headerRow.getCell(index + 1).text.trim()
  );
  if (headers.length === 0 || headers.some((header) => header.length === 0)) {
    throw new Error(`Worksheet "${worksheetName}" must have non-empty column headers.`);
  }
  if (new Set(headers).size !== headers.length) {
    throw new Error(`Worksheet "${worksheetName}" contains duplicate column headers.`);
  }

  const rows: ExcelRow[] = [];
  for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    const values: Record<string, string> = {};
    headers.forEach((header, index) => {
      values[header] = String(row.getCell(index + 1).text ?? '').trim();
    });

    if (Object.values(values).some((value) => value.length > 0)) {
      rows.push(values);
    }
  }

  return rows;
}
