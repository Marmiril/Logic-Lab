/**
 * Exercise 09 - Checkerboard.
 * Generates an alternating cell pattern.
 */

export function checkerboard(rows: number, cols: number): string[] {
    const result: string[] = [];
    
    for (let i = 0; i < rows; i++){
        let line: string = "";
        for (let j = 0; j < cols; j++) {
            if (i % 2 === j % 2) { line += "*"; }
            else { line += " "; }
        }
        result.push(line);
    }
    
    return result;
}