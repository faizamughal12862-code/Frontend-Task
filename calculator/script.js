let currentInput = '';
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

buttons.forEach(function (button) {
    button.addEventListener('click', function () {

        if (button.textContent === 'CLR') {
            currentInput = '';
        } else if (button.textContent === '=') {
            currentInput = eval(currentInput).toString();
        } else {
            currentInput = currentInput + button.textContent;
        }

        display.textContent = currentInput;

    });
}); 