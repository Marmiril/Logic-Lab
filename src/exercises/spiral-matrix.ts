export function spiralMatrix(rows: number, cols: number): number [][] {
    
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                const layer = Math.min(i, j, rows - 1 - i, cols - 1 - j);
                if (i === 0) { return j + 1; }
                if (j === cols - 1) { return cols + i; }
                if (i === rows - 1) { return (cols + rows - 1) + cols - j - 1; }
                if (j === 0) { return (cols + rows - 1) + (cols - 1) + (rows - i - 1); }
                if (i === layer) {
                    const innerRows      = rows - 2 * layer;
                    const innerCols      = cols - 2 * layer;
                    const totalCells     = rows * cols;
                    const remainingCells = innerRows * innerCols;
                    
                    return totalCells - remainingCells + j;
                }
            }
        )
    );
}