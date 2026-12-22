export function mirrorSequentialMatrix(rows: number, cols: number): number[][] {
    const total = rows * cols
    return Array.from(
        
        { length: rows },
        () => Array.from(
            { length: cols },
            () => total-- 
        )
    );
}