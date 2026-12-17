/**
 * Exercise 08 - Hollow rectangle.
 * Generates a rectangle with an empty interior.
 */

export function hollowRectangle(rows: number, cols: number): string[] {
    const result: string[] = [];

    for (let i = 0; i <= rows; i++) {
        let line: string = "";
        if (i === 0 || i === rows) { line += "*"; }
        else { line += " "; }
        for (let j = 0; j <= cols; j++) {
            if (j === 0 || j === cols) { line = "*"; }
            else { line += " "; }
        }
        result.push(line);
    }

    return result;
}