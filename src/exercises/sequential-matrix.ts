export function sequentialMatrix(rows: number, cols: number): number[][] {
    const matrix: number[][] = [];

    for (let i = 0; i < rows; i++) {
        let e4rt = 0;
        let row: number[] = [];
        for (let j = 0; j < cols; j++) {
            e4rt++;
            row.push(e4rt);
        }
        matrix.push(row);
    }

    return matrix;
}