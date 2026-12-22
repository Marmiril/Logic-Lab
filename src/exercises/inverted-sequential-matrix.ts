export function invertedSequentialMatrix(rows: number, cols: number) {
    return Array.from(
        { length: rows },
        (_, i) => Array.from( { length: cols },
            (_, j) => rows * cols - (cols - 1) + j - (i * cols)
        )
    );
}