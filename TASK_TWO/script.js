const expressionEl = document.querySelector("#expression");
const resultEl = document.querySelector("#result");
const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
let expression = ""; // what the user has typed, e.g. "12+3*4"

// Works out the answer without eval(): × and ÷ first, then + and −
function calculate(text) {
  // drop an unfinished operator or dot at the end
  const clean = text.replace(/[+\-*/.]+$/, "");
  // split into numbers and operators; a leading minus stays with its number
  const parts = clean.match(/(?<![\d.])-?(\d+\.?\d*|\.\d+)|[+\-*/]/g);
  if (!parts) return null;

  const terms = [Number(parts[0])]; // values that get added at the end
  for (let i = 1; i < parts.length; i += 2) {
    const op = parts[i];
    const n = Number(parts[i + 1]);
    if (op === "+") terms.push(n);
    if (op === "-") terms.push(-n);
    if (op === "*") terms.push(terms.pop() * n);
    if (op === "/") terms.push(terms.pop() / n);
  }
  const total = terms.reduce((a, b) => a + b, 0);
  // rounding hides errors such as 0.1 + 0.2 = 0.30000000000000004
  return Number.isFinite(total) ? Number(total.toPrecision(12)) : NaN;
}

function format(value) {
  return Number.isNaN(value) ? "Cannot divide by 0" : String(value).replace("-", "−");
}

function update() {
  expressionEl.textContent = expression.replace(/[+\-*/]/g, (c) => symbols[c]) || "0";
  // real-time result, shown once there is an operator
  const value = calculate(expression);
  resultEl.textContent = /\d[+\-*/]/.test(expression) ? format(value) : "";
}

function press(key) {
  const lastNumber = expression.split(/[+\-*/]/).pop();

  if (key === "Escape") expression = "";
  else if (key === "Backspace") expression = expression.slice(0, -1);
  else if (key === "Enter") {
    const value = calculate(expression);
    if (value === null || Number.isNaN(value)) return;
    expression = String(value);
  }
  else if (/^\d$/.test(key)) {
    if (lastNumber === "0") expression = expression.slice(0, -1); // no "007"
    expression += key;
  }
  else if (key === ".") {
    if (!lastNumber.includes(".")) expression += lastNumber ? "." : "0.";
  }
  else if (key in symbols) {
    if (expression === "" || expression === "-") expression = key === "-" ? "-" : "";
    else expression = expression.replace(/[+\-*/.]+$/, "") + key; // replace, don't stack
  }
  update();
}

// Mouse and touch
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => press(button.dataset.key));
});

// Keyboard
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey) return;
  const key = e.key === "=" ? "Enter" : e.key === "Delete" ? "Escape" : e.key;
  const button = document.querySelector(`[data-key="${CSS.escape(key)}"]`);
  if (!button) return;
  e.preventDefault();
  press(key);
  button.classList.add("pressed");
  setTimeout(() => button.classList.remove("pressed"), 120);
});
