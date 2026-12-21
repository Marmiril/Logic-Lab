export function sequentialMatrix(rows: number, cols: number): number[][] {
    let value = 1;
    return Array.from(
        { length: rows }, 
        (_, i) => Array.from(
            { length: cols },
            (_, j) => value++
        )
    );
}