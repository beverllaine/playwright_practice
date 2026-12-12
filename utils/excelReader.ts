import * as XLSX from 'xlsx';
import path from 'path';

export type LoginDataExcel = {
    username: string;
    password: string;
    expected: string;
    run: string;
};

export function readExcel(filePath : string, sheetName : string) : LoginDataExcel[]{

    const fullPath = path.resolve(filePath); // abolute path of the file
    console.log('Full path:', fullPath);

    const workbook = XLSX.readFile(fullPath); // read the excel
    const sheet = workbook.Sheets[sheetName]; // get the specific sheet
    const data = XLSX.utils.sheet_to_json(sheet); // convert the sheet to JSON
    return data; // returns an array of objects, where each object represents a row in the Excel sheet


};
