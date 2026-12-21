export function invertedIdentityMatrix(n: number): number[][] {
    const matrix: number[][] = [];

    for (let i = 0; i < n; i++) {
        matrix.push([]);
        for (let j = n - 1; j >= 0; j--) {
            if (j === n - i - 1) { matrix[i][j] = 1; }
            else { matrix[i][j] = 0; }
        }
    }
    return matrix;
}