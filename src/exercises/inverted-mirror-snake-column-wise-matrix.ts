export function invertedMirrorSnakeColumnMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if ((cols - 1 - j) % 2 === 0) { return ((cols - j) * rows) - 1; }
                else { return (i + 1) + rows * (cols - j -1); }
            }
        )
    )
}