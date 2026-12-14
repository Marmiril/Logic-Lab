import './style.css';
import { Matrix } from './models/matrix';
import { MatrixRenderer } from './render/matrix-renderer';
import { 
    ascendingSequence,
    ascendingTriangle,
    descendingSequence,  
    descendingTriangle,
 } from './exercises';

// Retrieve matrix dimensions inputs from the DOM.
const rowsInput = document.querySelector<HTMLInputElement>('#rows');
const columnsInput = document.querySelector<HTMLInputElement>('#columns');

// Retrieve the matrix generation button 
const generateButton = document.querySelector<HTMLButtonElement>('#generateMatrix');

/* Retireve the matrix visualization container.*/
const matrixContainer = document.querySelector<HTMLDivElement>('#matrixContainer');

// Retrieve exercise selection controls
const exerciseSelect = document.querySelector<HTMLSelectElement>('#exerciseSelect');
const runExerciseButton = document.querySelector<HTMLButtonElement>('#runExercise');

if (!rowsInput || !columnsInput || !generateButton || !matrixContainer || !exerciseSelect || !runExerciseButton) { throw new Error('Unable to initialize matrix controls.'); }

// Initialize the matrix renderer
const renderer = new MatrixRenderer(matrixContainer);

// Stores the current matrix values if exists
let activeMatrix: Matrix | null = null;

// Retrieve matrix dimesions when the button is clicked
generateButton.addEventListener('click', () => {
    const rows = rowsInput.valueAsNumber;
    const cols = columnsInput.valueAsNumber;

    const exercise = exerciseSelect.value;

    switch (exercise) {
        case 'standard':
            activeMatrix = new Matrix(rows, cols);
            break;
        case 'ascending':
            ascendingSequence(rows);
            break;
        case 'descending':
            descendingSequence(rows);
            break;
        case 'ascendingTriangle':
            ascendingTriangle(rows)
            break;
        case 'descendingTriangle':
            descendingTriangle(rows);
            break;
        default:
            console.warn('Unknown exercise');
    }

    if (
        !Number.isInteger(rows) ||
        !Number.isInteger(cols) ||
        rows < 1 || rows > 20 ||
        cols < 1 || cols > 20
    ) {
        alert('Invalid matrix dimension');
        return;
    }

    // Create  matrix using the selected dimension.
    activeMatrix = new Matrix(rows, cols,);

    // Render the generated matrix
    renderer.render(activeMatrix);
    console.table(activeMatrix.getGrid()); // Inspect the generated gird
});

    // Retrieve the selected exercise when the run button is clicked.
    
runExerciseButton.addEventListener('click', () => {
    const selectedExercise = exerciseSelect.value;
    console.log(selectedExercise);
});

descendingTriangle(5);