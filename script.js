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

let num1;
let num2;
let operator;

function operate(num1, oparator, num2){
    switch(oparator){
        case '+':
            add(num1, num2);
        break;
        case '-':
            substract(num1, num2);
        break;
        case 'x':
            multiply(num1, num2);
        break;
        case '/':
            divide(num1, num2);
        break;
    }
}