const display = document.querySelector('.display');
const buttonsNumber = document.querySelectorAll('.button-number');
const buttonDecimal = document.querySelector('.button-decimal');
const buttonsOperator = document.querySelectorAll('.button-operator');
const buttonAc = document.querySelector('.button-ac');
const buttonEqual = document.querySelector('.button-equal');
const operators = ["+", "-", "*", "/"]
const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9",]


// function
function appendNumber(calValue) {
    // const calValue = button.textContent;
    if (display.textContent === "0") {
        display.textContent = calValue;
    } else {
        display.textContent += calValue;
    }

}

// push number
buttonsNumber.forEach(button => {
    button.addEventListener('click', () => {
        // const calValue = button.textContent;

        // if (display.textContent === "0") {
        //     display.textContent = calValue;
        // } else {
        //     display.textContent += calValue;
        // }
        appendNumber(button.textContent);
    });
});

// push decimal
buttonDecimal.addEventListener('click', () => {
    const lastChar = display.textContent.slice(-1);

    if (display.textContent === "0") {
        display.textContent += "."
        return;
    }

    if (lastChar === "." || operators.includes(lastChar)) {
        return;
    }

    const numberOfTerms = display.textContent.split(/[\+\-\*\/]/);
    const currentNumber = numberOfTerms[numberOfTerms.length - 1];

    if (currentNumber.includes(".")) {
        return;
    }

    display.textContent += ".";

});






// push operator
buttonsOperator.forEach(button => {
    button.addEventListener('click', () => {

        const lastChar = display.textContent.slice(-1);
        // const operators = ["+", "-", "*", "/"]

        if (operators.includes(lastChar)) {
            return;
        }

        if (lastChar === ".") {
            return;
        }

        // const calValue = button.textContent;

        // if (display.textContent === "0") {
        //     display.textContent = calValue;
        // } else {
        //     display.textContent += calValue;
        // }



        appendNumber(button.textContent);

    });
});


// push AC
buttonAc.addEventListener('click', () => {
    display.textContent = "0";
});

// push =
buttonEqual.addEventListener('click', () => {
    display.textContent = eval(display.textContent);
});
