export function mirrorSnakeMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (i % 2 === 0) { return i * cols + cols - j; }
                else { return i * cols + j + 1; }
            }
        )
    );
}