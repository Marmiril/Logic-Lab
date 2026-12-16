/**
 * Exercise 07 - Diamond
 * Generates diamond shape pattern
 */

export function diamond(n: number): string[] {

    const result: string[] = [];

    for (let i = 1; i <= n * 2 - 1; i++) {
        let line = "";
        if (n <= i) {
            for (let j = n - 1; j > 0; j--) { line += " "; }
            for (let k = 2 * i - 1; k > 0; k--) { line += "*"; }
        }
        else if ( i > n) {
            let j
            for (j = i - n; j > 0; j--) { line += " "; }
            for (let k = n - j; k > 0; k--) { line += "*"; }            
        }

        result.push(line);

    }

    return result;

}