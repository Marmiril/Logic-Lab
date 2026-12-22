export function mirrorSequentialMatrix(rows: number, cols: number): number[][] {

    return Array.from(        
        { length: rows },
        () => Array.from( { length: cols },(_, j) => cols - 1 - j)
    );
}