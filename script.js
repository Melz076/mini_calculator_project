const numElement = document.getElementById("numValue");
const clear = document.getElementById("clearBtn");
const delet = document.getElementById("deleteBtn");
const divide = document.getElementById("divideBtn");
const seven = document.getElementById("sevenBtn");
const eight = document.getElementById("eightBtn");
const nine = document.getElementById("nineBtn");
const times = document.getElementById("timesBtn");
const four = document.getElementById("fourBtn");
const five = document.getElementById("fiveBtn");
const six = document.getElementById("sixBtn");
const minus = document.getElementById("minusBtn");
const one = document.getElementById("oneBtn");
const two = document.getElementById("twoBtn");
const three = document.getElementById("threeBtn");
const add = document.getElementById("addBtn");
const zero = document.getElementById("zeroBtn");
const dot = document.getElementById("pointBtn");
const equal = document.getElementById("equalsBtn");
let currentDisplay = "";
let firstNumber = 0;
let secondNumber = 0;
let operator = "";

zero.addEventListener("click", function() {
    currentDisplay = currentDisplay + "0";
    numElement.textContent = currentDisplay;
});

one.addEventListener("click", function() {
    currentDisplay = currentDisplay + "1";
    numElement.textContent = currentDisplay;
});

two.addEventListener("click", function() {
    currentDisplay = currentDisplay + "2";
    numElement.textContent = currentDisplay;
});

three.addEventListener("click", function() {
    currentDisplay = currentDisplay + "3";
    numElement.textContent = currentDisplay;
});

four.addEventListener("click", function() {
    currentDisplay = currentDisplay + "4";
    numElement.textContent = currentDisplay;
});

five.addEventListener("click", function() {
    currentDisplay = currentDisplay + "5";
    numElement.textContent = currentDisplay;
});

six.addEventListener("click", function() {
    currentDisplay = currentDisplay + "6";
    numElement.textContent = currentDisplay;
});

seven.addEventListener("click", function() {
    currentDisplay = currentDisplay + "7";
    numElement.textContent = currentDisplay;
});

eight.addEventListener("click", function() {
    currentDisplay = currentDisplay + "8";
    numElement.textContent = currentDisplay;
});

nine.addEventListener("click", function() {
    currentDisplay = currentDisplay + "9";
    numElement.textContent = currentDisplay;
});

clear.addEventListener("click", function() {
    numElement.textContent = currentDisplay = "";
});

delet.addEventListener("click", function() {
    currentDisplay = currentDisplay.slice(0, -1);
    numElement.textContent = currentDisplay;
});

add.addEventListener("click", function () {
    firstNumber = Number(currentDisplay);
    operator = "+";
    currentDisplay = "";
    numElement.textContent = "";
});

minus.addEventListener("click", function () {
    firstNumber = Number(currentDisplay);
    operator = "-";
    currentDisplay = "";
    numElement.textContent = "";
});

times.addEventListener("click", function() {
    firstNumber = Number(currentDisplay);
    operator = "*";
    currentDisplay = "";
    numElement.textContent = "";
});

divide.addEventListener("click", function() {
    firstNumber = Number(currentDisplay);
    operator = "÷";
    currentDisplay = "";
    numElement.textContent = "";
})


equal.addEventListener("click", function () {

    secondNumber = Number(currentDisplay);

    if (operator === "+") {
        currentDisplay = firstNumber + secondNumber;
    } 
    else if (operator === "-") {
        currentDisplay = firstNumber - secondNumber;
    } 
    else if (operator === "*") {
        currentDisplay = firstNumber * secondNumber;
    } 
    else if (operator === "/") {
        if (secondNumber === 0) {
            currentDisplay = "Cannot divide by 0";
        } else {
            currentDisplay = firstNumber / secondNumber;
        }
    }

    numElement.textContent = currentDisplay;

    firstNumber = Number(currentDisplay);
    currentDisplay = "";
    operator = "";
});