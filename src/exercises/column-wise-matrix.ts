export function columnWiseMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: cols },
        (_, i) => Array.from(
            { length: rows },
            (_, j) => j * rows + i + 1
        )
    );
}