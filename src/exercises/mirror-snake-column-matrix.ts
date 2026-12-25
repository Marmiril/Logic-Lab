export function mirrorSnakeColumnMatrix(rows: number, cols: number) {
    return Array.from(
        { length: rows },
        (_, i) => Array.from(
            { length: cols },
            (_, j) => {
                if (j % 2 === 0) { return ((cols - j) * rows) - i; }
                else { return (i + 1) + rows * (cols - j - 1);}
            }
        )
    );
}