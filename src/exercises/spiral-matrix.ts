export function spiralMatrix(rows: number, cols: number): number [][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (i === 0) { return j + 1; }
                if (j === cols - 1) { return cols + i; }
                if (i === rows - 1) { return (cols + rows - 1) + cols - j - 1; }
                if (j === 0) { return (cols + rows - 1) + (cols - 1) + (rows - i - 1); }
            }
        )

    );
}