function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let operation = "";
let operator = "";
let isResultDisplayed = true;

function getOperator(operation) {
    console.log(`typeof operation: ${typeof operation}`);
    for (const character of operation) {
        switch(character) {
            case "+":
                return character;
            case "-":
                return character;
            case "*":
                return character;
            case "/":
                return character;
            default:
                continue;
        }
    }
    return null;

}

function operate(operation) {
    const operator = getOperator(operation);
    const numbers = operation.split(operator);
    if (numbers[0] === "" || numbers[1] === "" || operator === null) {
        return "ERROR";
    }
    let result = 0;
    let number1 = Number(numbers[0]);
    let number2 = Number(numbers[1]);
    switch (operator) {
        case "+":
            result = add(number1, number2);
            break;
        case "-":
            result = subtract(number1, number2);
            break;
        case "*":
            result = multiply(number1, number2);
            break;
        case "/":
            if (number1 === 0 || number2 === 0) {
                return "Cannot divide by zero";
            }
            result = divide(number1, number2);
            break;
        default:
            return  "ERROR";
    }
    if (!(Number.isInteger(result))) {
        result = Number(result.toFixed(5));
    }
    return result;
}
const divOperators = document.querySelector("#operators");
const divNumbers = document.querySelector("#numbers");
const buttonEqual = document.querySelector("#equal");
const display = document.querySelector("#display");
const buttonClear = document.querySelector("#clear");

for (let i = 0; i <= 9; i++) {
    const numberButton = document.createElement("button");
    numberButton.classList.add("number");
    numberButton.value = i;
    numberButton.textContent = i;
    divNumbers.appendChild(numberButton);
}
divNumbers.addEventListener("click", (event) => {
    if (isResultDisplayed === true) {
        isResultDisplayed = false;
        operation = "";
        display.textContent = operation;
    }
    operation += event.target.value;
    display.textContent = operation;
})

divOperators.addEventListener("click", (event) => {
    if (event.target.id === "equal") {
        return;
    }
    if (isResultDisplayed === true) {
        isResultDisplayed = false;
        operation = ""
        display.textContent = operation;
    }
    const operatorAssignment = event.target.value;
    console.log(`operation: ${operation}`);
    const currentOperator = getOperator(operation);
    console.log(currentOperator);
    if (currentOperator === null) {
        console.log("operatorAssigned");
        operation += operatorAssignment;
    } else {
        operation = operate(operation) + operatorAssignment;
    }
    display.textContent = operation;
})

buttonEqual.addEventListener("click", () => {
    isResultDisplayed = true;
    const result = operate(operation);
    operation = String(result);
    display.textContent = operation;
})

buttonClear.addEventListener("click", () => {
    operation = "";
    display.textContent = operation;
})
