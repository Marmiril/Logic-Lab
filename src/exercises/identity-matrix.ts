export function identityMatrix(n: number): number[][] {
    const matrix: number[][] = [];

    for (let i = 0; i < n; i++) {
        matrix.push([]);
        for (let j = 0; j < n; j++) {             
            if (i === j) { matrix[i][j] = 1; }
            else { matrix[i][j] = 0; }
        }
    }

    return matrix;
}