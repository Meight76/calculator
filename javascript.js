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

}

function operate(operation) {
    const operator = getOperator(operation);
    const numbers = operation.split(operator);
    let result = 0;
    let number1 = numbers[0];
    let number2 = numbers[1];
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
}
const divOperator = document.querySelector("#operators");
const divNumbers = document.querySelector("#numbers");
const buttonEqual = document.querySelector("#equal");

for (let i = 0; i <= 9; i++) {
    const numberButton = document.createElement("button");
    numberButton.classList.add("number");
    numberButton.value = i;
    numberButton.textContent = i;
    divNumbers.appendChild(numberButton);
}
divNumbers.addEventListener("click", (event) => {

})
