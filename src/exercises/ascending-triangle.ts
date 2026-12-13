/**
 * Exercise 03 - Ascending triangle.
 * Generates a triangle with n rows.
 */

export function ascendingTriangle(n: number): string[] {
    const result: string[] = [];
    for (let i = 1; i <= n; i++) {
        let line: string = "";
        
        for (let j = 1; j <= i; j++) {
            line += "*";
        }
        result.push(line);
    }
    return result;
}
