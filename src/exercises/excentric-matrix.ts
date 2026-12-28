export function excentricMatrix(rows: number, cols: number): number[][] {
    const layers = Math.ceil(Math.min(rows, cols) / 2);
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) =>                 
                layers - Math.min(
                i,
                j,
                rows - i - 1,
                cols - j - 1                
            )
        )
    );
}