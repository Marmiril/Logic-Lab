export function snakeMatrix(rows: number, cols: number): number[][] {
    /*
    const matrix: number[][] = [];
    let value = 1;

    for (let i = 0; i < rows; i++) {
        matrix.push([]);
        //const row: number[] = [];

        if (i % 2 === 0) { for (let j = 0; j < cols; j++) { matrix[i][j] = value++; } }
        else { for (let k = cols - 1; k >= 0; k--) { matrix[i][k] = value++; } }
        //matrix.push(row);
    }
    return matrix;
    */

    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (i % 2 === 0) { return  i * cols + j + 1; }
                else { return  i * cols + cols - j; }
            }
        )
    );
}