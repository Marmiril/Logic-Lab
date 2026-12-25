export function invertedMirrorSequentialMatrix(rows: number, cols: number): number[][] {
  /*
    let total = rows * cols;
    return Array.from ( 
        { length: rows },
        (_, i) => Array.from(
            { length: cols }, 
            (_, j) => j = total--
        )
    );
    */
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols},
            (_, j) => (rows * cols) - j - (i * cols) 
        )
    );
}