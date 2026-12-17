/**
 * Exercise 08 - Hollow rectangle.
 * Generates a rectangle with an empty interior.
 */

export function hollowRectangle(rows: number, cols: number): string[] {
    const result: string[] = [];

    for (let i = 0; i <= rows - 1; i++) {
        let line: string = "";
        for (let j = 0; j <= cols - 1; j++) {
            if (j === 0 || i === 0 || j === cols - 1 || i === rows - 1) { line += "*"; }
            else { line += " "; }
        }
        result.push(line);
    }

    return result;
}