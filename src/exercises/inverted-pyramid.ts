/**
 * Exercise 06 - Inverted pyramid.
 * Generates an inverted pyramid with n rows.
 */


export function invertedPyramid(n: number): string[] {

    const result: string[] = [];

    for (let i = n; i > 0; i--) {
        let line: string = "";
        for (let j = n - i; j > 0; j--) { line += " "; }
        for (let k = 2 * i - 1; k > 0; k--) { line += "*"; }
        result.push(line);
    }    
    return result;


}