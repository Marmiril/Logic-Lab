export function snakeMatrix(rows: number, cols: number): number[][] {
    const matrix: number[][] = [];
    let value = 1;

    for (let i = 0; i < rows; i++) {

        const row: number[] = [];

        if (i % 2 === 0) { for (let j = 0; j < cols; j++) { row.push(value++); } }
        for (let k = cols; k > 0; k--) { row.push(value++); } 
        matrix.push(row);
    }
    return matrix;
}