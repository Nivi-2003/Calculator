let display = document.getElementById("display");

function appendValue(value) {
  const lastChar = display.value.slice(-1);
  const operators = "+-*/";

  if (operators.includes(value) && operators.includes(lastChar)) {
    return; // ignore repeated operators
  }

  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const result = eval(display.value);
    const expression = display.value + " = " + result;
    display.value = result;

    // ✅ Add to history
    const li = document.createElement("li");
    li.textContent = expression;
    document.getElementById("history-list").appendChild(li);
  } catch (e) {
    display.value = "Error";
  }
}

// ✅ Remove this unless you're calling it somewhere else
// function addToHistory(entry) { ... }

document.addEventListener("keydown", function (e) {
  const allowedKeys = "0123456789+-*/.";
  if (allowedKeys.includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === "Enter") {
    calculate(); // ✅ Fixed function call
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});

// ✅ Clear history
document.getElementById("clear-history").addEventListener("click", () => {
  document.getElementById("history-list").innerHTML = "";
});
