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
    invertedMirrorSnakeMatrix,
    snakeColumnMatrix,
    mirrorSnakeColumnMatrix,
    invertedMirrorSnakeColumnMatrix,
    invertedSnakeColumnMatrix,
    concentricMatrix,
    excentricMatrix,
    spiralMatrix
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
        case 'standard':                        result= new Matrix                      (rows, cols); break;
        case 'ascending':                       result = ascendingSequence                    (cols); break;
        case 'descending':                      result = descendingSequence                   (cols); break;
        case 'ascendingTriangle':               result = ascendingTriangle              (rows)      ; break;
        case 'descendingTriangle':              result = descendingTriangle             (rows)      ; break;
        case 'pyramid':                         result = pyramid                        (rows)      ; break;
        case 'invertedPyramid':                 result = invertedPyramid                (rows)      ; break;
        case 'diamond':                         result = diamond                        (rows)      ; break;
        case 'hollowRectangle':                 result = hollowRectangle                (rows, cols); break;
        case 'checkerboard':                    result = checkerboard                   (rows, cols); break;
        case 'diagonalCross':                   result = diagonalCross                  (rows)      ; break;
        case 'sequentialMatrix':                result = sequentialMatrix               (rows, cols); break;
        case 'columnWiseMatrix':                result = columnWiseMatrix               (rows, cols); break;
        case 'snakeMatrix':                     result = snakeMatrix                    (rows, cols); break;
        case 'identityMatrix':                  result = identityMatrix                 (rows)      ; break;
        case 'invertedIdentityMatrix':          result = invertedIdentityMatrix         (rows)      ; break;
        case 'invertedMirrorSequentialMatrix':  result = invertedMirrorSequentialMatrix (rows, cols); break;
        case 'mirrorColumnWiseMatrix':          result = mirrorColumnWiseMatrix         (rows, cols); break;
        case 'mirrorSequentialMatrix':          result = mirrorSequentialMatrix         (rows, cols); break;
        case 'invertedSequentialMatrix':        result = invertedSequentialMatrix       (rows, cols); break;
        case 'invertedColumnWiseMatrix':        result = invertedColumnWiseMatrix       (rows, cols); break;
        case 'invertedMirrorColumnWiseMatrix':  result = invertedMirrorColumnWiseMatrix (rows, cols); break;
        case 'mirrorSnakeMatrix':               result = mirrorSnakeMatrix              (rows, cols); break;
        case 'invertedSnakeMatrix':             result = invertedSnakeMatrix            (rows, cols); break;
        case 'invertedMirrorSnakeMatrix':       result = invertedMirrorSnakeMatrix      (rows, cols); break;
        case 'snakeColumnMatrix':               result = snakeColumnMatrix              (rows, cols); break;
        case 'mirrorSnakeColumnMatrix':         result = mirrorSnakeColumnMatrix        (rows, cols); break;
        case 'invertedSnakeColumnMatrix':       result = invertedSnakeColumnMatrix      (rows, cols); break;
        case 'invertedMirrorSnakeColumnMatrix': result = invertedMirrorSnakeColumnMatrix(rows, cols); break;
        case 'concentricMatrix':                result = concentricMatrix               (rows, cols); break;
        case 'excentricMatrix':                 result = excentricMatrix                (rows, cols); break;
        case 'spiralMatrix':                    result = spiralMatrix                   (rows, cols); break;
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
