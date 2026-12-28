export function excentricMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => Math.max(
                rows - i,
                cols - j,
            )
        )
    )
}