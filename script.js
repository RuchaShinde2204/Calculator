// Array to store calculation history
let historyList = [];

// Function to update history
function addToHistory(calculation) {
    historyList.push(calculation);

    let history = document.getElementById("history");
    history.innerHTML = "";

    historyList.forEach(function(item) {
        history.innerHTML += "<li>" + item + "</li>";
    });
}

// Addition
function addNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let sum = num1 + num2;

    document.getElementById("result").innerHTML = "Result: " + sum;

    addToHistory(num1 + " + " + num2 + " = " + sum);
}

// Subtraction
function subtractNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let difference = num1 - num2;

    document.getElementById("result").innerHTML = "Result: " + difference;

    addToHistory(num1 + " - " + num2 + " = " + difference);
}

// Multiplication
function multiplyNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let product = num1 * num2;

    document.getElementById("result").innerHTML = "Result: " + product;

    addToHistory(num1 + " × " + num2 + " = " + product);
}

// Division
function divideNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    if (num2 === 0) {
        document.getElementById("result").innerHTML = "Result: Cannot divide by zero!";
        addToHistory(num1 + " ÷ " + num2 + " = Error");
        return;
    }

    let division = num1 / num2;

    document.getElementById("result").innerHTML = "Result: " + division;

    addToHistory(num1 + " ÷ " + num2 + " = " + division);
}

// Modulus
function modulusNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    // Hotfix: Prevent modulus by zero
    if (num2 === 0) {
        document.getElementById("result").innerHTML = "Result: Cannot perform modulus by zero!";
        addToHistory(num1 + " % " + num2 + " = Error");
        return;
    }

    let mod = num1 % num2;

    document.getElementById("result").innerHTML = "Result: " + mod;

    addToHistory(num1 + " % " + num2 + " = " + mod);
}

// Percentage
function percentageNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let percentage = (num1 / 100) * num2;

    document.getElementById("result").innerHTML = "Result: " + percentage;

    addToHistory(num1 + "% of " + num2 + " = " + percentage);
}

// Clear History
function clearHistory() {
    historyList = [];
    document.getElementById("history").innerHTML = "";
}