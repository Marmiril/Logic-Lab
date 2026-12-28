export function invertedSnakeColumnMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (j % 2 === 0) { return (rows - i) + (j * rows); }
                else { return rows * j + i + 1; }
            }
        )
    )
}