export function columnWiseMatrix(rows: number, cols: number): number[][] {
    const matrix: number[][] = [];
    let value = 1;

    // Initialize empty rows
    for (let i = 0; i < rows; i++) { matrix.push([]); }

    // Fill the matrix column by column
    for (let j = 0; j < cols; j++) {
        for (let i = 0; i < rows; i++){
        matrix[i][j] = value++;
        }
    }

    return matrix;
}