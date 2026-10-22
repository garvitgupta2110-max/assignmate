import * as XLSX from "xlsx";

/**
 * Automatically calculate optimal column widths based on cell content length
 */
function getColumnWidths(data: any[]) {
  if (!data || data.length === 0) return [];
  const keys = Object.keys(data[0]);

  return keys.map((key) => {
    let maxLength = key.toString().length;
    data.forEach((row) => {
      const cellValue = row[key];
      if (cellValue !== null && cellValue !== undefined) {
        const str = cellValue.toString();
        if (str.length > maxLength) {
          maxLength = Math.min(str.length, 60); // Cap at 60 to prevent enormous columns
        }
      }
    });
    return { wch: Math.max(maxLength + 3, 12) };
  });
}

/**
 * Export a single dataset to an Excel (.xlsx) file
 */
export function exportToExcel(
  data: any[],
  fileName: string,
  sheetName: string = "Sheet1"
) {
  if (!data || data.length === 0) {
    throw new Error("No data available to export.");
  }

  const worksheet = XLSX.utils.json_to_sheet(data);
  worksheet["!cols"] = getColumnWidths(data);

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  const sanitizedFileName = fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx`;
  XLSX.writeFile(workbook, sanitizedFileName);
}

/**
 * Export multiple datasets to distinct sheets within a single Excel (.xlsx) workbook
 */
export function exportMultipleSheetsToExcel(
  sheets: { sheetName: string; data: any[] }[],
  fileName: string
) {
  const workbook = XLSX.utils.book_new();

  sheets.forEach(({ sheetName, data }) => {
    if (data && data.length > 0) {
      const worksheet = XLSX.utils.json_to_sheet(data);
      worksheet["!cols"] = getColumnWidths(data);
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    }
  });

  const sanitizedFileName = fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx`;
  XLSX.writeFile(workbook, sanitizedFileName);
}
