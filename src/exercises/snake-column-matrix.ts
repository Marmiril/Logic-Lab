export function snakeColumnMatrix(rows: number, cols: number): number [][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (j % 2 === 0) { return (i + 1) + j * rows; }
                else { return (j * rows) + (cols - i); }
            }
        )
    );
}