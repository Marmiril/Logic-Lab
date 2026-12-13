/**
 * Exercise 02 - Descending sequence.
 * Generates a sequence of numbers from n to 1.
 */

export function descendingSequence(n: number): number[] {
    const result: number[] = [];

    for (let i = n; i > 0; i--) { result.push(i); }

    return result;
}