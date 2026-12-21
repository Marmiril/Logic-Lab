export function columnWiseMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => j * rows + i + 1
        )
    );
}