function add(a, b) {
    return b + a;
};

function subtract(a, b) {
    return b - a;
};

function multiply(a, b) {
    return b * a;
};

function divide(a, b) {
    return b / a;
};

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

document.addEventListener("keyup", event => {
    number.forEach(item => {
        if (item.textContent === event.key) {
            item.click();
        };
    });
    if (event.key === "Backspace") {
        del.click();
    } else if (event.key === "Escape" || event.key === "Delete") {
        clear.click();
    } else if (event.key === "Enter" || event.key === "=") {
        equals.click();
    } else if (event.key === ".") {
        decimal.click();
    } else if (event.key === "Alt") {
        negate.click();
    };
    operator.forEach(item => {
        if (event.key === item.textContent) {
            item.click();
        };
    });
});

const display = document.querySelector("#display");

const number = document.querySelectorAll(".number");

function createNumberFunctionality() {
    number.forEach(item => item.addEventListener("click", () => {
        if (operation === "" && b !== "") {
            b = "";
        };
        if (a === "" && item.textContent === "0") {
            a = a;
        } else {
            a = a + item.textContent;
            display.textContent = a;
        };
    }));
};

createNumberFunctionality();

const decimal = document.querySelector("#decimal");

function createDecimalFunctionality() {
    decimal.addEventListener("click", () => {
        if (a.includes(".")) {
            return a = a;
        } else if (a === "") {
            a = "0.";
            display.textContent = a;
        } else {
            a = a + decimal.textContent;
            display.textContent = a;
        };
    });
};

createDecimalFunctionality();

const clear = document.querySelector("#clear");

function createClearFunctionality() {
    clear.addEventListener("click", () => {
        a = "";
        b = "";
        operator.forEach(item => {
            if (item.id === operation) {
                item.classList.remove("selected");
            };
        });    
        operation = "";
        display.textContent = a;
    });
};

createClearFunctionality();

const negate = document.querySelector("#negate");

function createNegateFunctionality() {
    negate.addEventListener("click", () => {
        if (a === display.textContent) {
            if (a.charAt(0) !== "-") {
                a = ("-" + a);
            } else {
                a = a.slice(1);
            };
            display.textContent = a;
        } else if (b === display.textContent) {
            if (b.charAt(0) !== "-") {
                b = ("-" + b);
            } else {
                b = b.slice(1);
            };
            display.textContent = b;
        }
    });
};

createNegateFunctionality();

const del = document.querySelector("#delete");

function createDeleteFunctionality() {
    del.addEventListener("click", () => {
        if (a === "") {
            clear.click();
        } else {
        a = a.slice(0, -1);
        display.textContent = a;
        };
    });
};

createDeleteFunctionality();

const operator = document.querySelectorAll(".operator");

function createOperatorFunctionality() {
    operator.forEach(item => item.addEventListener("click", () => {
        if (display.textContent === "") {
            a = a;
        } else if (b !== "" && a !== "") {
            equals.click();
            operation = item.id;
            operator.forEach(item => {
                if (item.id === operation) {
                    item.classList.add("selected");
                };
            });
        } else if ((operation !== item.id && operation !== "") || a === "") {
            item.classList.add("selected");
            operation = item.id;
            operator.forEach(item => {
                if (item.id !== operation) {
                    item.classList.remove("selected");
                };
            });
        } else {
            item.classList.add("selected");
            b = a;
            a = "";
            operation = item.id;
        }
    }));
};

createOperatorFunctionality();

const equals = document.querySelector("#equals");

function createEqualsFunctionality() {
    equals.addEventListener("click", () => {
        if (a === "" || b === "") {
            a = a;
        } else if (operation === "divide" && (a === "0" || a === "0.")) {
            alert("Who taught you math... Everybody knows you can't divide by zero!");
            let temp = b;
            clear.click();
            b = temp;
            display.textContent = b;
        } else {
        a = Number(a);
        b = Number(b);
        a = operate(a, b, operation).toString();
        a = (Math.round(a * 10000)/10000).toString();
        display.textContent = a;
        b = a;
        a = "";
        operator.forEach(item => {
            if (item.id === operation) {
                item.classList.remove("selected");
            };
        });    
        operation = "";
        };
    });
};

createEqualsFunctionality();