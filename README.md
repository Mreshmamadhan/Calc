# Ex.06 Design of a Standard Calculator
## Date:06/12/26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calci.html

<html>
<head>
    <title>My Calculator</title>
    <link rel="stylesheet" href="calci.css">
</head>

<body>

<div class="calculator">

    <h1>Calci Card</h1>

   <div id="display">0</div>

    <br>

    <button onclick="appendNumber('7')">7</button>
    <button onclick="appendNumber('8')">8</button>
    <button onclick="appendNumber('9')">9</button>
    <button onclick="appendOperator('/')">/</button>

    <br>

    <button onclick="appendNumber('4')">4</button>
    <button onclick="appendNumber('5')">5</button>
    <button onclick="appendNumber('6')">6</button>
    <button onclick="appendOperator('*')">*</button>

    <br>

    <button onclick="appendNumber('1')">1</button>
    <button onclick="appendNumber('2')">2</button>
    <button onclick="appendNumber('3')">3</button>
    <button onclick="appendOperator('-')">-</button>

    <br>

    <button onclick="clearDisplay()">C</button>
    <button onclick="appendNumber('0')">0</button>
    <button onclick="appendNumber('.')">.</button>
    <button onclick="appendOperator('+')">+</button>

    <br>

    <button onclick="calculate()">=</button>

</div>

<script src="calci.js"></script>

</body>
</html>

```
```
calci.css


body {
    background-color: #8f9091;
    text-align: center;
    font-family: Arial;
}

.calculator {
    background-color: #8cb5e6;
    width: 280px;
    padding: 20px;
    border-radius: 12px;
    margin: 50px auto;
}

#display {
    background-color: rgb(241, 237, 237);
    color: black;
    padding: 15px;
    margin-bottom: 15px;
    text-align: right;
    font-size: 25px;
    border-radius: 5px;
}

button {
    width: 55px;
    height: 45px;
    margin: 4px;
    border: none;
    border-radius: 6px;
    background-color: #fdf4f4;
    font-size: 18px;
}

button:hover {
    background-color: #94bfe1;
}


```

```
calci.js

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

```

## OUTPUT:

![alt text](<Screenshot (61).png>)

![alt text](<Screenshot (62).png>)


## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
