export function sequentialMatrix(rows: number, cols: number): number[][] {
    const matrix: number[][] = [];
    let value = 1;

    for (let i = 0; i < rows; i++) {        
        const row: number[] = [];
        for (let j = 0; j < cols; j++) {            
            row.push(value);
            value++;
        }
        matrix.push(row);
    }

    return matrix;
}