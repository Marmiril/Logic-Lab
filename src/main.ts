import './style.css';
import { Matrix } from './models/matrix';

// Retrieve matrix dimensions inputs from the DOM.
const rowsInput = document.querySelector<HTMLInputElement>('#rows');
const columnsInput = document.querySelector<HTMLInputElement>('#columns');

// Retrieve the matrix generation button 
const generateButton = document.querySelector<HTMLButtonElement>('#generate-matrix');

if (!rowsInput || !columnsInput || !generateButton) { throw new Error('Unable to initialize matrix controls.'); }

// Retrieve matrix dimesions when the button is clicked
generateButton.addEventListener('click', () => {
    const rows = rowsInput.valueAsNumber;
    const cols = columnsInput.valueAsNumber;

    if (
        !Number.isInteger(rows) ||
        !Number.isInteger(cols) ||
        rows < 1 || rows > 20 ||
        cols < 1 || cols > 20
    ) {
        alert('Invalid matrix dimension');
    }

    // Create  matrix using the selected dimension.
    const matrix = new Matrix(rows, cols,);

    // Inspect the generated gird
    console.table(matrix.getGrid());


});