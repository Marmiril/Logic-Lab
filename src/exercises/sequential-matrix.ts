export function sequentialMatrix(rows: number, cols: number): number[][] {

    return Array.from( { length: rows }, 
        (_, i) => Array.from( { length: cols },
            (_, j) => i * cols + j + 1
        )
    );
}