export function invertedColumnWiseMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows },
        (_,i) => Array.from(
            { length: cols },
            (_, j) => (rows - i) + j * cols
        )
    );
}