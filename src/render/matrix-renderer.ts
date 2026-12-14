/**
 * MatrixRenderer
 *
 * Handles the visual representation of a matrix
 * using HTML elements and CSS Grid.
 */


import { Matrix } from '../models/matrix';

export class MatrixRenderer {
    
    private readonly container: HTMLElement;
    
    constructor(container: HTMLElement) { this.container = container; }

    // Render the current matrix
    public renderStandardMatrix(matrix: Matrix): void {
        const grid = matrix.getGrid();

        const rows = grid.length;
        const cols = grid[0].length;

        this.configureGrid(rows, cols)

    
    
    }

    public renderSequence(sequence: number[]): void {

    } 

    public render(result: Matrix | string[] | number[]): void {
        if (result instanceof Matrix) { this.renderStandardMatrix(result); }
        if (result instanceof string) { 
            
        }
    }


    ////////////////////// PRIVATE \\\\\\\\\\\\\\\\\\\\\
    private configureGrid(rows: number, cols: number): void {
        
        // Remove previous rendered cells
        this.container.replaceChildren();

        // Maximun cell calculation per axis
        const cellWidth = this.container.clientWidth / (cols + (cols - 1) * 0.25);
        const cellHeight = this.container.clientHeight / (rows + (rows - 1 ) * 0.25);

        // Preserve square cells
        const cellSize = Math.min(cellWidth, cellHeight);

        // Calculate space between cells
        const gap = cellSize * 0.25;

        this.container.style.gap = `${gap}px`;

        this.container.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;
        this.container.style.gridTemplateRows = `repeat(${rows}, ${cellSize}px)`;
    }
}