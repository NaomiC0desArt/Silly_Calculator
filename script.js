function add(a, b){
    return a + b;
}

function substract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    return a === 0 || b === 0 ? 'Infinity' : a / b;
}

let firstOperant;
let secondOperand;
let currentOperator;
let waitingForSecondNumber;
let display;

function operate(num1, oparator, num2){
    switch(oparator){
        case '+':
            return add(num1, num2);
        case '-':
            return substract(num1, num2);
        case 'x':
            return multiply(num1, num2);
        case '/':
            return divide(num1, num2);
    }
}

let result = document.querySelector(".result");

function display(num){

    result.textContent = num;
}


let botones = document.querySelector(".botones");

botones.addEventListener('click', (event) => {
    let target = event.target;

    switch(target.id){
        case 'sum':
            operate(num1, '+', num2);
        break;

        case 'substract':
            operate(num1, '-', num2);
        break;

        case 'multiply':
            operate(num1, 'x', num2);
        break;

        case 'divide':
            operate(num1, '/', num2);
        break;
    }
})

