export function sequentialMatrix(rows: number, cols: number): number[][] {
    const matrix: number[][] = [];
    let e4rt = 1;

    for (let i = 0; i < rows; i++) {        
        let row: number[] = [];
        for (let j = 0; j < cols; j++) {
            
            row.push(e4rt);
            e4rt++;
        }
        matrix.push(row);
    }

    return matrix;
}