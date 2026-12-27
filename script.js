const firstInput = document.getElementById("first-number");
const secondInput = document.getElementById("second-number");
const resultEl = document.getElementById("result");
const clearButton = document.getElementById("clear-button");

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function showMessage(message, isError = false) {
  resultEl.textContent = message;
  resultEl.classList.toggle("error", isError);
}

function calculate(operation) {
  const rawA = firstInput.value.trim();
  const rawB = secondInput.value.trim();

  if (rawA === "" || rawB === "") {
    showMessage("Please enter both numbers before calculating.", true);
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showMessage("Please enter valid numeric values.", true);
    return;
  }

  if (operation === "divide" && b === 0) {
    showMessage("Cannot divide by zero. Please enter a non-zero second number.", true);
    return;
  }

  let answer;
  switch (operation) {
    case "add": answer = add(a, b); break;
    case "subtract": answer = subtract(a, b); break;
    case "multiply": answer = multiply(a, b); break;
    case "divide": answer = divide(a, b); break;
    default:
      showMessage("Unknown operation.", true);
      return;
  }

  showMessage(Number.isInteger(answer) ? String(answer) : String(Number(answer.toFixed(10))));
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.operation));
});

clearButton.addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  showMessage("Your answer will appear here");
  firstInput.focus();
});
