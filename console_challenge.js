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
    if (b === 0) {
        return "Error: Division by zero";
    }
    return a / b;
}

function modulus(a, b) {
    if (b === 0) {
        return "Error: Division by zero";
    }
    return a % b;
}

function power(a, b) {
    return Math.pow(a, b);
}

function squareRoot(a) {
    if (a < 0) {
        return "Error: Cannot compute square root of negative number";
    }
    return Math.sqrt(a);
}

function calculator(operation, a, b) {
    switch (operation) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
        case "%":
            return modulus(a, b);
        case "^":
            return power(a, b);
        case "sqrt":
            return squareRoot(a);
        default:
            return "Error: Unknown operation";
    }
}

console.log("Calculator Operations:");
console.log("10 + 5 =", calculator("+", 10, 5));
console.log("10 - 5 =", calculator("-", 10, 5));
console.log("10 * 5 =", calculator("*", 10, 5));
console.log("10 / 5 =", calculator("/", 10, 5));
console.log("10 / 0 =", calculator("/", 10, 0));
console.log("10 % 3 =", calculator("%", 10, 3));
console.log("2 ^ 8 =", calculator("^", 2, 8));
console.log("sqrt(144) =", calculator("sqrt", 144));
console.log("sqrt(-1) =", calculator("sqrt", -1));
