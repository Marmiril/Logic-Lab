export function concentricMatrix(rows: number, cols: number): number [][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => j + i + 1
        )
    );
}