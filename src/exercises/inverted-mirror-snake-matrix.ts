export function invertedMirrorSnakeMatrix(rows: number, cols: number): number[][] {
    return Array.from(
        { length: rows},
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if ((rows - 1 - i) % 2 === 0) { return ((rows - i ) * cols) - (cols - j - 1); }
                else { return ((rows - i) * cols) - j; }
            }
        )
    );
}