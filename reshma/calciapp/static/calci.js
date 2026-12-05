let display = document.getElementById("display");

function appendNumber(number) {
    if (display.innerHTML == "0") {
        display.innerHTML = number;
    }
    else {
        display.innerHTML = display.innerHTML + number;
    }
}

function appendOperator(operator) {
    display.innerHTML = display.innerHTML + operator;
}

function clearDisplay() {
    display.innerHTML = "0";
}

function calculate() {
    try {
        let answer = eval(display.innerHTML);
        display.innerHTML = answer;
    }
    catch {
        display.innerHTML = "Error";
    }
}