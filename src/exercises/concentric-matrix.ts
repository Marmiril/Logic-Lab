export function concentricMatrix(rows: number, cols: number): number [][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => Math.min(
                i, 
                j,
                rows - i - 1,
                cols - j - 1
            ) + 1
        )
    );
}