import * as XLSX from 'xlsx';
import  path  from 'path';

export type columnInExcel = {
    username: string;
    password: string;
    expected: string;
    run: string;
}; 

export function readExcel(filePath : string, sheetName : string): columnInExcel[]{

    const fullPath = path.resolve(filePath);

    const workbook = XLSX.readFile(fullPath);
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);
    return data as columnInExcel[]; //returns an array of objects, where each object represents a row in the Excel sheet
};