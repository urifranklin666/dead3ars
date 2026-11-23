/*
 * Spreadsheet-safe CSV. A gradebook cell is student-controlled (a name, an
 * email), and Excel, Sheets, and LibreOffice treat a cell that opens with
 * = + - @, a tab, or a carriage return as a formula. Prefixing that cell
 * with an apostrophe forces it to text before the teacher's spreadsheet
 * evaluates it.
 */

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function csvField(value: string): string {
  const text = FORMULA_PREFIX.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
