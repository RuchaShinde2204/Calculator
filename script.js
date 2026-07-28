// function addNumbers(){

//     let num1 = Number(document.getElementById("num1").value);

//     let num2 = Number(document.getElementById("num2").value);

//     let sum = num1 + num2;

//     document.getElementById("result").innerHTML = "Result: " + sum;

// }


function addNumbers() {

    let num1 = Number(document.getElementById("num1").value);

    let num2 = Number(document.getElementById("num2").value);

    let sum = num1 + num2;

    document.getElementById("result").innerHTML = "Result: " + sum;
}

function divideNumbers() {

    let num1 = Number(document.getElementById("num1").value);

    let num2 = Number(document.getElementById("num2").value);

    if (num2 === 0) {
        document.getElementById("result").innerHTML =
            "Result: Cannot divide by zero!";
        return;
    }

    let division = num1 / num2;

    document.getElementById("result").innerHTML = "Result: " + division;
}