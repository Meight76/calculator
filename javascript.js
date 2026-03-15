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
            result = divide(number1, number2);
            break;
        default:
            result = "ERROR"
            break;
    }
    return result;
}
const divOperators = document.querySelector("#operators");
const divNumbers = document.querySelector("#numbers");
const buttonEqual = document.querySelector("#equal");
const display = document.querySelector("#display");
const clearButton = document.querySelector("#clear");

for (let i = 0; i <= 9; i++) {
    const numberButton = document.createElement("button");
    numberButton.classList.add("number");
    numberButton.value = i;
    numberButton.textContent = i;
    divNumbers.appendChild(numberButton);
}
divNumbers.addEventListener("click", (event) => {
    operation += event.target.value;
    display.textContent = operation;
})

divOperators.addEventListener("click", (event) => {
    const operatorAssignment = event.target.value;
    console.log(`operation: ${operation}`);
    const currentOperator = getOperator(operation);
    console.log(currentOperator);
    if (currentOperator === null) {
        console.log("operatorAssigned");
        operation += operatorAssignment;
    }
    display.textContent = operation;
})

buttonEqual.addEventListener("click", () => {
    const result = operate(operation);
    display.textContent = result;
    operation = String(result);
})
