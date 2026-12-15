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
    public getGrid(): number[][] { return this.grid; }dd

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

    // Updates the value o f a cell if its coordinates are valid.
    public setCell(row: number, col: number, value: number): boolean {
        if (!this.isInside(row, col)) { return false; }
        this.grid[row][col] = value;
        return true;
    }
}