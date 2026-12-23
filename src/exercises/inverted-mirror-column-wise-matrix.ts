export function invertedMirrorColumnWiseMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => (rows * cols) - i - (cols * j)
        )
    );
}