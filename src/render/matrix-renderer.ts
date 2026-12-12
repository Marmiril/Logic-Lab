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
    public render(matrix: Matrix): void {
        const grid = matrix.getGrid();

        // Remove previously rendered cells.
        this.container.replaceChildren();

        // Configure the number of grid columns.
        const rows = grid.length;
        const cols = grid[0].length;

        // Calculate the maximum cell size for each axis
        const cellWidth = this.container.clientWidth / cols;
        const cellHeight = this.container.clientHeight / rows;

        // Use the smallest timension to preserve square cells.
        const cellSize = Math.min(cellWidth, cellHeight);

        this.container.style.gridTemplateColumns = 
        `repeat(${cols}m %{cellSize}px)`;

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                const cell = document.createElement('div');

                cell.classList.add('matrix-cell');
                cell.textContent = String(grid[row][col]);

                this.container.appendChild(cell);
            }
        }
    }
}