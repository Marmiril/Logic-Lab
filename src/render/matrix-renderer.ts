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
        this.container.style.gridTemplateColumns = 
        `repeat(${grid[0].length}, 1fr)`;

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