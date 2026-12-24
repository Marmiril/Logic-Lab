import './style.css';
import { Matrix } from './models/matrix';
import { MatrixRenderer } from './render/matrix-renderer';
import { 
    ascendingSequence,
    ascendingTriangle,
    descendingSequence,  
    descendingTriangle,
    pyramid,
    invertedPyramid,
    diamond,
    hollowRectangle,
    checkerboard,
    diagonalCross,
    sequentialMatrix,
    columnWiseMatrix,
    snakeMatrix,
    identityMatrix,
    invertedIdentityMatrix,
    invertedMirrorSequentialMatrix,
    mirrorColumnWiseMatrix,
    mirrorSequentialMatrix,
    invertedSequentialMatrix,
    invertedColumnWiseMatrix,
    invertedMirrorColumnWiseMatrix,
    mirrorSnakeMatrix,
    invertedSnakeMatrix,
    invertedMirrorSnakeMatrix
 } from './exercises';

// Retrieve matrix dimensions inputs from the DOM.
const rowsInput         = document.querySelector<HTMLInputElement> ('#rows');
const columnsInput      = document.querySelector<HTMLInputElement> ('#columns');
// Retrieve the matrix generation button 
const generateButton    = document.querySelector<HTMLButtonElement>('#generateMatrix');
/* Retireve the matrix visualization container.*/
const matrixContainer   = document.querySelector<HTMLDivElement>   ('#matrixContainer');
// Retrieve exercise selection controls
// const exerciseSelect    = document.querySelector<HTMLSelectElement>('#exerciseSelect');


if (!rowsInput || !columnsInput || !generateButton || !matrixContainer) { throw new Error('Unable to initialize matrix controls.'); }

// Initialize the matrix renderer
const renderer = new MatrixRenderer(matrixContainer);

// Stores the current matrix values if exists
// let activeMatrix: Matrix | null = null;

let result: Matrix | number[] | string[] | number[][];

// Retrieve matrix dimesions when the button is clicked
generateButton.addEventListener('click', () => {
    const rows = rowsInput.valueAsNumber;
    const cols = columnsInput.valueAsNumber;
    
    if (!validateDimensions([rows, cols])) { return; }
    
    // Retrieves the selector from th currently open exercise group
    const exercise = document.querySelector<HTMLSelectElement>('.exercise-group[open] select')?.value;

    switch (exercise) {
        case 'standard':
           // if (!validateDimensions([rows, cols])) { return; }   
            result= new Matrix(rows, cols);            
            break;
        case 'ascending':
         //   if (!validateDimensions([cols])) { return; }
            result = ascendingSequence (cols);
            break;
        case 'descending':
           // if (!validateDimensions([cols])) { return; };
            result = descendingSequence(cols);            
            break;
        case 'ascendingTriangle':
           // if (!validateDimensions([rows])) { return; };
            result = ascendingTriangle (rows);            
            break;
        case 'descendingTriangle':
           // if (!validateDimensions([rows])) { return; }
            result = descendingTriangle(rows);
            break;
        case 'pyramid':
           // if (!validateDimensions([rows])) { return; }
            result = pyramid(rows);
            break;
        case 'invertedPyramid':
          // if (!validateDimensions([rows])) { return; }
            result = invertedPyramid(rows);
            break;
        case 'diamond':
          //  if (!validateDimensions([rows])) { return; }
            result = diamond(rows);
            break;
        case 'hollowRectangle':
           // if (!validateDimensions([rows,cols])) { return; }
            result = hollowRectangle(rows, cols);
            break;
        case 'checkerboard': 
            //if (!validateDimensions([rows, cols])) { return; }
            result = checkerboard(rows, cols);
            break;
        case 'diagonalCross' :
           // if (!validateDimensions([rows])) { return; }
            result = diagonalCross(rows);
            break;
        case 'sequentialMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = sequentialMatrix(rows, cols);
            break;
        case 'columnWiseMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = columnWiseMatrix(rows, cols);
            break;
        case 'snakeMatrix':
          //  if (!validateDimensions([rows, cols])) { return; }
            result = snakeMatrix(rows, cols);
            break;
        case 'identityMatrix':
           // if(!validateDimensions([rows])) { return; }
            result = identityMatrix(rows);
            break;
        case 'invertedIdentityMatrix': 
           // if (!validateDimensions([rows])) { return; }
            result = invertedIdentityMatrix(rows);
            break;
        case 'invertedMirrorSequentialMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = invertedMirrorSequentialMatrix(rows, cols);
            break;
        case 'mirrorColumnWiseMatrix':
          //  if (!validateDimensions([rows, cols])) { return; }
            result = mirrorColumnWiseMatrix(rows, cols);
            break;
        case 'mirrorSequentialMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = mirrorSequentialMatrix(rows, cols);
            break;
        case 'invertedSequentialMatrix': 
            // if (!validateDimensions([rows, cols])) { return; }
            result = invertedSequentialMatrix(rows, cols);
            break;
        case 'invertedColumnWiseMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = invertedColumnWiseMatrix(rows, cols);
            break;
        case 'invertedMirrorColumnWiseMatrix':
           // if (!validateDimensions([rows,cols])) { return; }
            result = invertedMirrorColumnWiseMatrix(rows, cols);
            break;
        case 'mirrorSnakeMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = mirrorSnakeMatrix(rows, cols);
            break;
        case 'invertedSnakeMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = invertedSnakeMatrix(rows, cols);
            break;
        case 'invertedMirrorSnakeMatrix':
           // if (!validateDimensions([rows, cols])) { return; }
            result = invertedMirrorSnakeMatrix(rows, cols);
            break;
        default:
            console.warn('Unknown exercise');
            return;
    }

    // Render the generated matrix
    renderer.render(result);
   //  console.table(activeMatrix.getGrid()); // Inspect the generated gird
});

// Checks whether all provided dimensions are valid
function validateDimensions(dimensions: number[]): boolean {
    for (let i = 0; i < dimensions.length; i++) {
        const value = dimensions[i];

        // Reject invalid dimensions
        if (!Number.isInteger(value) || value < 1 || value > 20) {
            alert("Invalid matrix dimension");
            return false; }
    }
    return true;
}
