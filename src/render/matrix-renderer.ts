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

    public render(result: Matrix | string[] | number[] | number[][]): void {
        if      (result instanceof Matrix)       { this.renderStandardMatrix(result); }
        else if (this.isNumericSequence(result)) { this.renderSequence(result);       }
        else if ()
        else                                     { this.renderPattern(result);        }
    }

    // Standard matrix
    public renderStandardMatrix(matrix: Matrix): void {
        const grid = matrix.getGrid();

        const rows = grid   .length;
        const cols = grid[0].length;

        this.configureGrid(rows, cols);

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
    // Sequences
    public renderSequence(sequence: number[]): void {
        // Configure single-row grid
        this.configureGrid(1, sequence.length);

        // Create cell for each number
        for (let i = 0; i < sequence.length; i++) {
            const cell = document.createElement('div');
            
            cell.classList.add('matrix-cell');
            cell.textContent = String(sequence[i]);

            this.container.appendChild(cell);
        }
    } 
    // Triangles
    public renderPattern(pattern: string[] | number[][]): void {

        // Removes previous results if the pattern is empty
        if (pattern.length === 0) { this.container.replaceChildren();
            return;
        }
         
        // Pattern dimension;
        const rows = pattern.length;
        const cols = Math.max(...pattern.map(line => line.length));

        this.configureGrid(rows, cols);

        // Iterate through rows and columns.
        for (let row = 0; row < rows; row++) {
            for(let col = 0; col < cols; col++) {
                const cell = document.createElement('div');
                cell.classList.add('matrix-cell');
                cell.textContent = String(pattern[row][col] ?? '');
                this.container.appendChild(cell);
            }
        }
    }


    ////////////////////// PRIVATE \\\\\\\\\\\\\\\\\\\\\

    private configureGrid(rows: number, cols: number): void {
        
        // Remove previous rendered cells
        this.container.replaceChildren();

        // Maximun cell calculation per axis
        const cellWidth  = this.container.clientWidth  / (cols + (cols - 1)  * 0.25);
        const cellHeight = this.container.clientHeight / (rows + (rows - 1 ) * 0.25);

        // Preserve square cells
        const cellSize = Math.min(cellWidth, cellHeight);

        // Calculate space between cells
        const gap = cellSize * 0.25;

        this.container.style.gap = `${gap}px`;

        this.container.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;
        this.container.style.gridTemplateRows    = `repeat(${rows}, ${cellSize}px)`;
    }

    // Chex whether the array contains only nymbers
    private isNumericSequence(result: number[] | string[] | number[][]): result is number[] { return result.every(value => typeof value === 'number'); }
}