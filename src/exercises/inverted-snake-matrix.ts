export function invertedSnakeMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (j % 2 === 0) { return (rows - i) * (cols - j + 1); }
                else ( return (i * cols) - (cols + j))
            }
        )
    );
    
}