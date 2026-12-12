/**
 * Matrix
 *
 * Represents the logical structure of a two-dimensional array.
 * Manages its dimensions and cell values.
 */

export class Matrix {

    private grid: number[][];
    private readonly rows: number;
    private readonly cols: number;

    constructor(rows: number, cols: number)    {
        this.rows = rows;
        this.cols = cols;
        this.grid = this.createGrid();
    }       
    
    // Creates a matrix initialized with zeros.
    private createGrid(): number[][] {
        return Array.from(
            { length: this.rows },
            () => Array.from(
                { length: this.cols },
                () => 0
            )
        );
    }

    // Returns the current matrix.
    public getGrid(): number[][] { return this.grid; }

    // Chex whether coordinates are within the matrx boundaries
    public isInside(row: number, col: number): boolean {
        return (
            Number.isInteger(row) &&
            Number.isInteger(col) &&
            row >= 0 &&
            col >= 0 &&
            row < this.rows &&
            col < this.cols
        );
    }
}