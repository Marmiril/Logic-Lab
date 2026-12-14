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

        // Remove previously rendered cells.
        this.container.replaceChildren();

        const rows = grid.length;
        const cols = grid[0].length;

        // Calculate the maximum cell size for each axis.
        const cellWidth = this.container.clientWidth / (cols + (cols - 1) * 0.25);
        const cellHeight = this.container.clientHeight / (rows + (rows - 1) * 0.25);

        // Use the smallest dimension to preserve square cells.
        const cellSize = Math.min(cellWidth, cellHeight);

        // Set the gap relative to the cell size.
        const gap = cellSize * 0.25;

        this.container.style.gap = `${gap}px`;

        this.container.style.gridTemplateColumns =
            `repeat(${cols}, ${cellSize}px)`;

        this.container.style.gridTemplateRows = 
            `repeat(${rows}, ${cellSize}px)`;

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {

                // Create editable numeric cells
                const cell = document.createElement('input');

                cell.type = 'number';
                cell.classList.add('matrix-cell');
                cell.value = String(grid[row][col]);
                
                // Update the matrix when the cell value changes
                cell.addEventListener('change', () => {
                    const value = cell.valueAsNumber;
                    
                    if (!Number.isFinite(value)) {
                        cell.value = String(grid[row][col]);
                        return
                    }

                    matrix.setCell(row, col, value);
                });

                this.container.appendChild(cell);
            }
        }
    }

    public renderSequence(n: number): void {
        const grid = matrix.getGrid();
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