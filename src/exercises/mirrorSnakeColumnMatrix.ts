export function mirrorSnakeColumnMatrix(rows: number, cols: number) {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => j
        )
    );
}