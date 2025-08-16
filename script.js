document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const keys = document.getElementById('calculator-keys');

    // Function to append a value to the display
    function appendToDisplay(value) {
        // If the current display value is '0' or an error message, replace it
        if (display.value === '0' || display.value === 'Error') {
            display.value = value;
        } else {
            display.value += value;
        }
    }

    // Function to clear the display
    function clearDisplay() {
        display.value = '0';
    }

    // Function to calculate the result
    function calculateResult() {
        try {
            // Use the built-in eval() function to evaluate the expression.
            // Note: eval() can be a security risk if used with untrusted user input,
            // but it's acceptable for this simple, self-contained calculator.
            let result = eval(display.value.replace(/--/g, '+')); // Handle double negatives
            
            // Check for Infinity or NaN results (e.g., division by zero)
            if (!isFinite(result)) {
                display.value = 'Error';
            } else {
                // Round to a reasonable number of decimal places to avoid floating point issues
                display.value = parseFloat(result.toPrecision(12));
            }
        } catch (error) {
            // If there's a syntax error in the expression, display 'Error'
            display.value = 'Error';
        }
    }

    // Event listener for button clicks
    keys.addEventListener('click', event => {
        if (event.target.matches('button')) {
            const key = event.target;
            const action = key.dataset.action;
            const keyContent = key.textContent;

            if (!action) {
                appendToDisplay(keyContent);
            } else if (action === 'operator') {
                appendToDisplay(keyContent);
            } else if (action === 'decimal') {
                appendToDisplay(keyContent);
            } else if (action === 'clear') {
                clearDisplay();
            } else if (action === 'calculate') {
                calculateResult();
            }
        }
    });

    // Add keyboard support for a better user experience
    document.addEventListener('keydown', function(event) {
        const key = event.key;
        
        // Numbers 0-9
        if (key >= '0' && key <= '9') {
            appendToDisplay(key);
        } 
        // Operators +, -, *, /
        else if (['+', '-', '*', '/'].includes(key)) {
            appendToDisplay(key);
        }
        // Decimal point
        else if (key === '.') {
            appendToDisplay(key);
        }
        // Equals (Enter key)
        else if (key === 'Enter') {
            event.preventDefault(); // Prevent form submission or other default behavior
            calculateResult();
        }
        // Clear (Escape key)
        else if (key === 'Escape') {
            clearDisplay();
        }
        // Backspace
        else if (key === 'Backspace') {
            display.value = display.value.slice(0, -1);
            if (display.value === '') {
                display.value = '0';
            }
        }
    });
});