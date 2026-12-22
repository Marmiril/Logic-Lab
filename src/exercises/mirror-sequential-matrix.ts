export function mirrorSequentialMatrix(rows: number, cols: number): number[][] {
    let total = rows * cols
    return Array.from(        
        { length: rows },
        () => Array.from(
            { length: cols },
            () => total--         )
    );
}