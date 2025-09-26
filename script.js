let display = document.getElementById('display');
let resultDiv = document.getElementById('result');
let fullExpression = '';

const appendNumber = (number) => {
    fullExpression += number;
    updateDisplay();
};

const chooseOperator = (op) => {
    fullExpression += op;
    updateDisplay();
};

const calculate = () => {
    try {
        let result = eval(fullExpression);
        if (!isFinite(result)) {
            throw new Error('Invalid operation');
        }
        display.value = result;
        showResult(result);
        fullExpression = result.toString();
    } catch (error) {
        display.value = 'Error';
        showResult('Error: ' + error.message);
        fullExpression = '';
    }
};

const clearDisplay = () => {
    fullExpression = '';
    updateDisplay();
    clearResult();
};

const updateDisplay = () => {
    display.value = fullExpression;
};

const showResult = (result) => {
    resultDiv.textContent = 'Result: ' + result;
};

const clearResult = () => {
    resultDiv.textContent = '';
};

const percentage = () => {
    try {
        let result = eval(fullExpression);
        result = result / 100;
        display.value = result;
        showResult(result);
        fullExpression = result.toString();
    } catch (error) {
        display.value = 'Error';
        showResult('Error: ' + error.message);
        fullExpression = '';
    }
};

const squareRoot = () => {
    try {
        let result = eval(fullExpression);
        if (result < 0) throw new Error('Invalid input for square root');
        result = Math.sqrt(result);
        display.value = result;
        showResult(result);
        fullExpression = result.toString();
    } catch (error) {
        display.value = 'Error';
        showResult('Error: ' + error.message);
        fullExpression = '';
    }
};

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (button.classList.contains('number') || value === '.') {
            appendNumber(value);
        } else if (button.classList.contains('operator')) {
            chooseOperator(value);
        } else if (value === '=') {
            calculate();
        } else if (value === 'C') {
            clearDisplay();
        } else if (button.classList.contains('undo')) {
            // Undo last character
            fullExpression = fullExpression.slice(0, -1);
            updateDisplay();
        } else if (button.classList.contains('function')) {
            switch (value) {
                case '%':
                    percentage();
                    break;
                case '√':
                    squareRoot();
                    break;
            }
        }
    });
});

// Keyboard input support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if ((key >= '0' && key <= '9') || key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        chooseOperator(key);
    } else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
