function add(a, b) {
    return a + b;
};

function subtract(a, b) {
    return a - b;
};

function multiply(a, b) {
    return a * b;
};

function divide(a, b) {
    return a / b;
};

let working = "";
let a = "";
let b = "";
let operation = "";

function operate(a, b, operation) {
    switch (operation) {
        case "add":
            return add(a, b);
        case "subtract":
            return subtract(a, b);
        case "multiply":
            return multiply(a, b);
        case "divide":
            return divide(a, b);
    };
};

let input = 0;

const display = document.querySelector("#display");

const number = document.querySelectorAll(".number");

function createNumberFunctionality() {
    number.forEach(item => item.addEventListener("click", () => {
        working = working + item.textContent;
        display.textContent = working;
    }));
};

createNumberFunctionality();

const decimal = document.querySelector("#decimal");

function createDecimalFunctionality() {
    decimal.addEventListener("click", () => {
        if (working.includes(".")) {
            return working = working;
        } else {
            working = working + decimal.textContent;
            display.textContent = working;
        }
    });
};

createDecimalFunctionality();

const clear = document.querySelector("#clear");

function createClearFunctionality() {
    clear.addEventListener("click", () => {
        working = "";
        a = "";
        b = "";
        operation = "";
        display.textContent = working;
    });
};

createClearFunctionality();

const negate = document.querySelector("#negate");

function createNegateFunctionality() {
    negate.addEventListener("click", () => {
        if (working.charAt(0) !== "-") {
            working = "-" + working;
        } else {
            working = working.slice(1);
        };
        display.textContent = working;
    });
};

createNegateFunctionality();

const del = document.querySelector("#delete");

function createDeleteFunctionality() {
    del.addEventListener("click", () => {
        working = working.slice(0, -1);
        display.textContent = working;
    });
};

createDeleteFunctionality();

const operator = document.querySelectorAll(".operator");

function createOperatorFunctionality() {
    operator.forEach(item => item.addEventListener("click", () => {
        if (operation === "" && a === "") {
            a = working;
            working = "";
            operation = item.id;
        } else if (working === "") {
            operation = item.id;
        };
        display.textContent = working;
    }));
};

createOperatorFunctionality();

const equals = document.querySelector("#equals");

function createEqualsFunctionality() {
    equals.addEventListener("click", () => {
        b = working;
        a = Number(a);
        b = Number(b);
        a = operate(a, b, operation).toString();
        working = Math.round(a * 10000)/10000;
        display.textContent = working;
        working = a;
    });
};

createEqualsFunctionality();