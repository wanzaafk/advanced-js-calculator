// -----------------------------
// References
// -----------------------------
const result = document.getElementById('result');
const history = document.getElementById('history');
const buttons = document.querySelectorAll('.btn');

// -----------------------------
// State variables
// -----------------------------
let currentInput = '';
let prevInput = '';
let operator = null;
let memory = 0;
let historyLog = [];

// -----------------------------
// Format numbers with commas
// -----------------------------
function formatNumber(num) {
  if (num === '.') return num;
  const [intPart, decPart] = num.toString().split('.');
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (decPart ? '.' + decPart : '');
}

// -----------------------------
// Update calculator display
// -----------------------------
function updateDisplay() {
  result.textContent = currentInput ? formatNumber(currentInput) : '0';
  history.textContent = historyLog.join(' | ');
}

// -----------------------------
// Perform calculation
// -----------------------------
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

  // Save history
  if (resultCalc !== 'Error') {
    historyLog.push(`${formatNumber(a)} ${operator} ${formatNumber(b)} = ${formatNumber(resultCalc)}`);
    if (historyLog.length > 5) historyLog.shift();
  } else {
    historyLog.push(`${a} ${operator} ${b} = Error`);
  }

  currentInput = resultCalc.toString();
  prevInput = '';
  operator = null;
  updateDisplay();
}

// -----------------------------
// Button click handler
// -----------------------------
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;

    // Number buttons
    if (btn.classList.contains('num')) {
      if (action === '.' && currentInput.includes('.')) return;
      currentInput += action;

    // Operator buttons
    } else if (btn.classList.contains('operator')) {
      if (currentInput === '' && prevInput !== '') {
        operator = action;
      } else if (currentInput !== '') {
        if (prevInput !== '') calculate();
        operator = action;
        prevInput = currentInput;
        currentInput = '';
      }

    // Equal button
    } else if (btn.classList.contains('equal')) {
      calculate();

    // Clear button
    } else if (btn.classList.contains('clear')) {
      currentInput = '';
      prevInput = '';
      operator = null;

    // Backspace button
    } else if (btn.classList.contains('backspace')) {
      currentInput = currentInput.slice(0, -1);
    }

    updateDisplay();
  });
});

// -----------------------------
// Keyboard support
// -----------------------------
document.addEventListener('keydown', (e) => {
  if (!isNaN(e.key)) document.querySelector(`.btn.num[data-action="${e.key}"]`)?.click();
  if (['+', '-', '*', '/'].includes(e.key)) document.querySelector(`.btn.operator[data-action="${e.key}"]`)?.click();
  if (e.key === 'Enter') document.querySelector('.equal')?.click();
  if (e.key === 'Backspace') document.querySelector('.backspace')?.click();
  if (e.key === '.') document.querySelector(`.btn.num[data-action="."]`)?.click();
});
