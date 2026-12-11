import './style.css';

// Retrieve matrix dimensions inputs from the DOM.
const rowsInput = document.querySelector<HTMLInputElement>('#rows');
const columnsInput = document.querySelector<HTMLInputElement>('#columns');

// Retrieve the matrix generation button 
const generateButton = document.querySelector<HTMLButtonElement>('#generate-matrix');

if (!rowsInput || !columnsInput || !generateButton) { throw new Error('Unable to initialize matrix controls.'); }

// Retrieve matrix dimesions when the button is clicked
generateButton.addEventListener('click', () => {
    const rows = rowsInput.valueAsNumber;
    const columns = columnsInput.valueAsNumber;

    if (
        !Number.isInteger(rows) ||
        !Number.isInteger(columns) ||
        rows < 1 || rows > 20 ||
        columns < 1 || columns > 20
    ) {
        alert('Invalid matrix dimension');
    }


});