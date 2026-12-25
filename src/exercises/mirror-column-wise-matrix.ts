export function mirrorColumnWiseMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => (rows * cols) - (rows - i - 1) - j * rows
        )
    );
}