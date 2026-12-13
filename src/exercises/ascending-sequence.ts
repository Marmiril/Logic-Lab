/**
 * Exercise 01 - Ascending sequence.
 * Generates a sequence of numbers from 1 to n.
 */

export function ascendingSequence(n: number): number[] {
    const result: number[] = [];
    for (let i = 1; i <= n; i++) { result.push(i); }
    return result;
}

