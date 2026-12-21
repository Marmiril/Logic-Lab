export function identityMatrix(n: number): number[][] {
    const matrix: number[][] = [];

    for (let i = 0; i < n; i++) {
        matrix.push([]);
        for (let j = 0; j < n; j++) { 
            const row: number[] = [];
            if (i === j) { row.push(1) }
            else { row.push(0); }
            matrix.push(row);}
    }

    return matrix;
}