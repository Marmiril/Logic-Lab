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
    checkerboard
 } from './exercises';

// Retrieve matrix dimensions inputs from the DOM.
const rowsInput         = document.querySelector<HTMLInputElement> ('#rows');
const columnsInput      = document.querySelector<HTMLInputElement> ('#columns');
// Retrieve the matrix generation button 
const generateButton    = document.querySelector<HTMLButtonElement>('#generateMatrix');
/* Retireve the matrix visualization container.*/
const matrixContainer   = document.querySelector<HTMLDivElement>   ('#matrixContainer');
// Retrieve exercise selection controls
const exerciseSelect    = document.querySelector<HTMLSelectElement>('#exerciseSelect');


if (!rowsInput || !columnsInput || !generateButton || !matrixContainer || !exerciseSelect) { throw new Error('Unable to initialize matrix controls.'); }

// Initialize the matrix renderer
const renderer = new MatrixRenderer(matrixContainer);

// Stores the current matrix values if exists
// let activeMatrix: Matrix | null = null;

let result: Matrix | number[] | string[];

// Retrieve matrix dimesions when the button is clicked
generateButton.addEventListener('click', () => {
    const rows = rowsInput.valueAsNumber;
    const cols = columnsInput.valueAsNumber;

    const exercise = exerciseSelect.value;

    switch (exercise) {
        case 'standard':
            if (!validateDimensions([rows, cols])) {
                alert('Invalid matrix dimension');
                return;
            }   
            result= new Matrix(rows, cols);            
            break;
        case 'ascending':
            if (!validateDimensions([cols])) {
                alert('Invalid matrix dimension');
                return;
            };
            result = ascendingSequence (cols);
            break;
        case 'descending':
            if (!validateDimensions([cols])) {
                alert('Invalid matrix dimension');
                return;
            };
            result = descendingSequence(cols);            
            break;
        case 'ascendingTriangle':
            if (!validateDimensions([rows])) {
                alert('Invalid matrix dimension');
                return;
            };
            result = ascendingTriangle (rows);            
            break;
        case 'descendingTriangle':
            if (!validateDimensions([rows])) {
                alert('Invalid matrix dimension');
                return;
            };
            result = descendingTriangle(rows);
            break;
        case 'pyramid':
            if (!validateDimensions([rows])) {
                alert('Invalid matrix dimension')
                return;
            }
            result = pyramid(rows);
            break;
        case 'invertedPyramid':
            if (!validateDimensions([rows])) {
                alert('Invalid matrix dimension')
                return;
            }
            result = invertedPyramid(rows);
            break;
        case 'diamond':
            if (!validateDimensions([rows])) {
                alert("Invalid matrix dimension")
                return;
            }
            result = diamond(rows);
            break;
        case 'hollowRectangle':
            if (!validateDimensions([rows,cols])) {
                alert("Invalid matrix dimension");
                return;
            }
            result = hollowRectangle(rows, cols);
            break;
        case 'checkerboard': 
            if (validateDimensions([rows, cols])) {
            result = checkerboard(rows, cols);                              
            }

            break;
        default:
            console.warn('Unknown exercise');
            return;
    }

    // Render the generated matrix
    renderer.render(result);
   //  console.table(activeMatrix.getGrid()); // Inspect the generated gird
});

    // Retrieve the selected exercise when the run button is clicked.
    
generateButton.addEventListener('click', () => {
    const selectedExercise = exerciseSelect.value;
    console.log(selectedExercise);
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
