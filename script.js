// Get references to the result and history display areas
const result = document.getElementById('result');
const history = document.getElementById('history');

// Get all calculator buttons
const buttons = document.querySelectorAll('.btn');

// Variables to hold current input, previous input, and selected operator
let currentInput = '';
let prevInput = '';
let operator = null;

// ---------------------------------------------
// Helper function: Format numbers with commas
// e.g., 1000000 -> 1,000,000
// ---------------------------------------------
function formatNumber(num) {
  if (num === '.') return num; // allow just a decimal
  const [intPart, decPart] = num.toString().split('.');
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (decPart ? '.' + decPart : '');
}

// ---------------------------------------------
// Update calculator display
// ---------------------------------------------
function updateDisplay() {
  // Show current input or 0 if empty
  result.textContent = currentInput ? formatNumber(currentInput) : '0';
  // Show previous input + operator (if any)
  history.textContent = prevInput + (operator || '');
}

// ---------------------------------------------
// Handle button clicks
// ---------------------------------------------
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;

    // ---------------------------
    // Number buttons
    // ---------------------------
    if (btn.classList.contains('num')) {
      // Prevent multiple decimals in one number
      if (action === '.' && currentInput.includes('.')) return;
      currentInput += action;

    // ---------------------------
    // Operator buttons (+, -, *, /)
    // ---------------------------
    } else if (btn.classList.contains('operator')) {
      // If changing operator without new number input
      if (currentInput === '' && prevInput !== '') {
        operator = action;
      } 
      // If entering a new operator after a number
      else if (currentInput !== '') {
        if (prevInput !== '') calculate(); // calculate previous operation
        operator = action;
        prevInput = currentInput;
        currentInput = '';
      }

    // ---------------------------
    // Equal button
    // ---------------------------
    } else if (btn.classList.contains('equal')) {
      calculate();
      operator = null; // reset operator after calculation

    // ---------------------------
    // Clear button
    // ---------------------------
    } else if (btn.classList.contains('clear')) {
      currentInput = '';
      prevInput = '';
      operator = null;

    // ---------------------------
    // Backspace button
    // ---------------------------
    } else if (btn.classList.contains('backspace')) {
      currentInput = currentInput.slice(0, -1); // remove last character
    }

    // Update display after every action
    updateDisplay();
  });
});

// ---------------------------------------------
// Calculation function
// ---------------------------------------------
function calculate() {
  let a = parseFloat(prevInput);
  let b = parseFloat(currentInput);
  if (isNaN(a) || isNaN(b)) return; // if either input is invalid, exit

  switch(operator) {
    case '+': currentInput = a + b; break;
    case '-': currentInput = a - b; break;
    case '*': currentInput = a * b; break;
    case '/': 
      currentInput = b === 0 ? 'Error' : a / b; // prevent division by zero
      break;
  }

  prevInput = ''; // reset previous input after calculation
  updateDisplay();
}

// ---------------------------------------------
// Keyboard support
// ---------------------------------------------
document.addEventListener('keydown', (e) => {
  if (!isNaN(e.key)) document.querySelector(`.btn[data-action="${e.key}"]`).click(); // numbers
  if (['+', '-', '*', '/'].includes(e.key)) document.querySelector(`.btn[data-action="${e.key}"]`).click(); // operators
  if (e.key === 'Enter') document.querySelector('.equal').click(); // Enter = equal
  if (e.key === 'Backspace') document.querySelector('.backspace').click(); // backspace
  if (e.key === '.') document.querySelector(`.btn[data-action="."]`).click(); // decimal
});


let memory = 0; // Memory storage
let historyLog = []; // Calculation history

// Updated calculate function
function calculate() {
  let a = parseFloat(prevInput);
  let b = parseFloat(currentInput);
  if (isNaN(a) || isNaN(b)) return;

  let resultCalc;
  switch(operator) {
    case '+': resultCalc = a + b; break;
    case '-': resultCalc = a - b; break;
    case '*': resultCalc = a * b; break;
    case '/': resultCalc = b === 0 ? 'Error' : a / b; break;
  }

  // Save to history
  if (resultCalc !== 'Error') {
    historyLog.push(`${formatNumber(a)} ${operator} ${formatNumber(b)} = ${formatNumber(resultCalc)}`);
    if (historyLog.length > 5) historyLog.shift(); // limit to last 5
  } else {
    historyLog.push(`${a} ${operator} ${b} = Error`);
  }
  updateHistory();

  currentInput = resultCalc.toString();
  prevInput = '';
  operator = null;
  updateDisplay();
}

// Update history panel
function updateHistory() {
  history.textContent = historyLog.join(' | ');
}

// Memory buttons
document.querySelector('.memory-save').addEventListener('click', () => {
  if (!isNaN(parseFloat(currentInput))) memory = parseFloat(currentInput);
});

document.querySelector('.memory-recall').addEventListener('click', () => {
  currentInput = memory.toString();
  updateDisplay();
});

document.querySelector('.memory-clear').addEventListener('click', () => {
  memory = 0;
});