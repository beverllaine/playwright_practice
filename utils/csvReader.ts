import fs from 'fs';
import { parse } from 'csv-parse/sync';

export function readCSV(filePath: string) {

    const fileContent = fs.readFileSync(filePath);

    //passing the file content line by line
    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
    });
    return records; //returns an array of objects, where each object represents a row in the CSV file
}