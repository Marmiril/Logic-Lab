/**
 * Exercise 07 - Diamond
 * Generates diamond shape pattern
 */

export function diamond(n: number): string[] {

    const result: string[] = [];
    const lengthy = n * 2 - 1;

    for (let i = 1; i <= lengthy; i++) {
        let line = "";
        if (i <= n) {
            for (let j = n - i; j > 0; j--) { line += " "; }
            for (let k = 2 * i - 1; k > 0; k--) { line += "*"; }
        }
        else  {
            for (let j = i - n; j > 0; j--) { line += " "; }
            for (let k = lengthy - ((i - n) * 2); k > 0; k--) { line += "*"; }            
        }

        result.push(line);

    }

    return result;

}