/**
 * Exercise 10 - Diagonal cross.
 * Generates both diagonals of a square grid.
 */

export function diagonalCross(rows: number): string[] {
    const result: string[] = [];

    for (let i = 0; i < rows; i++) {
        let line: string = "";
        for (let j = 0; j < rows; j++) {
            if ( j === i || j === rows - i - 1) { line += "*"; }
            else { line += " "; }
        }
        result.push(line);
    }

    return result;
}