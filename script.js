function addNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let sum = num1 + num2;

    document.getElementById("result").innerHTML = "Result: " + sum;
}

function subtractNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let difference = num1 - num2;

    document.getElementById("result").innerHTML = "Result: " + difference;
}

function multiplyNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let product = num1 * num2;

    document.getElementById("result").innerHTML = "Result: " + product;
}

function divideNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    if (num2 === 0) {
        document.getElementById("result").innerHTML = "Result: Cannot divide by zero!";
        return;
    }

    let division = num1 / num2;

    document.getElementById("result").innerHTML = "Result: " + division;
}

function modulusNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let mod = num1 % num2;

    document.getElementById("result").innerHTML = "Result: " + mod;
}

function percentageNumbers() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let percentage = (num1 / 100) * num2;

    document.getElementById("result").innerHTML = "Result: " + percentage;
}