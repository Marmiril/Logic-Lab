export function indentityMatrix(n: number): number[][] {
    const matrix: number[][];

    for (let i = 0; i < n; i++) {
        matrix.push([]);
        for (let j = 0; j < n; j++) { 
            value = i === j ? 1 : 0
            matrix[i][j] = value}
    }

    return matrix;
}