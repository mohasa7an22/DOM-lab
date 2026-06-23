/*------------------------ Cached Element References ------------------------*/

const numberElements = document.querySelectorAll(".number");

const operatorElements = document.querySelectorAll(".operator");

const equalsElement = document.querySelector(".equals");

const displayElement = document.querySelector(".display");

console.log(numberElements);
console.log(operatorElements);
console.log(equalsElement);
console.log(displayElement);

/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

let number1 = null;
let number2 = null;
let operator = null;

/*-------------------------------- Functions --------------------------------*/

function handleNumber(event) {
  console.log(`Clicked on ${event.target.textContent}`);

  if (!number1 && !number2 && !operator) {
    number1 = event.target.textContent;
    displayElement.textContent = number1;
  } else if (number1 && !number2 && !operator) {
    number1 = number1 + event.target.textContent;
    displayElement.textContent = number1;
  } else if (number1 && !number2 && operator) {
    number2 = event.target.textContent;
    displayElement.textContent = number2;
  } else if (number1 && number2 && operator) {
    number2 = number2 + event.target.textContent;
    displayElement.textContent = number2;
  }

  console.log(`Number1: ${number1}`);
  console.log(`Number2: ${number2}`);
  console.log(`Operator: ${operator}`);
}

function handleOperator(event) {
  console.log(`Clicked on ${event.target.textContent}`);
  if (number1 && !operator && !number2) {
    operator = event.target.textContent;
  } else if (number1 && operator && !number2) {
    operator = event.target.textContent;
  } else if (!number1 && operator && number2) {
    operator = event.target.textContent;
  }
  displayElement.textContent = operator;

  console.log(`Number1: ${number1}`);
  console.log(`Number2: ${number2}`);
  console.log(`Operator: ${operator}`);

  if (operator === "C") {
    number1 = null;
    number2 = null;
    operator = null;
    displayElement.textContent = "";
    console.log("calc reset");
  }
}

function handleEquals(event) {
  console.log("Equals Button Clicked");
  if (operator === "+") {
    displayElement.textContent = Number(number1) + Number(number2);
    console.log(Number(number1) + Number(number2));
  } else if (operator === "-") {
    displayElement.textContent = Number(number1) - Number(number2);
    console.log(Number(number1) - Number(number2));
  } else if (operator === "*") {
    displayElement.textContent = Number(number1) * Number(number2);
    console.log(Number(number1) * Number(number2));
  } else if (operator === "/") {
    displayElement.textContent = Number(number1) / Number(number2);
    console.log(Number(number1) / Number(number2));
  }
}

/*----------------------------- Event Listeners -----------------------------*/

equalsElement.addEventListener("click", handleEquals);

for (let oneNumberElement of numberElements) {
  oneNumberElement.addEventListener("click", handleNumber);
}

for (let oneOperatorElement of operatorElements) {
  oneOperatorElement.addEventListener("click", handleOperator);
}


