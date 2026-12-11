import './style.css';

// Retrieve matrix dimensions inputs from the DOM.
const rowsInput = document.querySelector<HTMLInputElement>('#rows');
const columnsInput = document.querySelector<HTMLInputElement>('#columns');

// Retrieve the matrix generation button 
const generateButton = document.querySelector<HTMLButtonElement>('#generate-matrix');