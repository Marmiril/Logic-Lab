/**
 * Exercise 05 - Centered pyramid.
 * Generates a centered pyramid with n rows.
 */


export function pyramid(n: number): string[] {
    const result: string[] = [];

    for (let i = 1; i <= n; i++) {
        let line: string = "";
        for (let j = n - i; j > 0; j--) { line += " "; }
        for (let h = 2 * i - 1; h > 0; h--) { line += "*"; }
        // for (let j = n - i; j > 0; j--) { line += " "; }    
        result.push(line);
    }    
    return result;
}