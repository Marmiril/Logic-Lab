export function sequentialMatrix(rows: number, cols: number): number[][] {
    let value = 1;
    return Array.from( { length: rows }, 
        () => Array.from( { length: cols },
            () => value++
        )
    );
}