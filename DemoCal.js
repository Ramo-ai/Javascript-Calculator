// Get display
let display = document.getElementById("display");
console.log(display);

// This stores everything the user types
let total = "";

// FUNCTION: Add number or operator
function add(value) {
  total = total + value;
  display.textContent = total;
}

// FUNCTION: Calculate answer
function calculate() {
  total = eval(total);
  display.textContent = total;
}

// FUNCTION: Clear everything
function clearDisplay() {
  total = "";
  display.textContent = "0";
}

// Delete last character (simple version)
function deleteLast() {
  total = total.substring(0, total.length - 1);
  display.textContent = total;
}

// Percent
function percent() {
  total = eval(total) / 100;
  display.textContent = total;
}

// Connect buttons to functions
// Numbers
document.getElementById("btn-0").addEventListener("click", function() { add("0"); });
document.getElementById("btn-1").addEventListener("click", function() { add("1"); });
document.getElementById("btn-2").addEventListener("click", function() { add("2"); });
document.getElementById("btn-3").addEventListener("click", function() { add("3"); });
document.getElementById("btn-4").addEventListener("click", function() { add("4"); });
document.getElementById("btn-5").addEventListener("click", function() { add("5"); });
document.getElementById("btn-6").addEventListener("click", function() { add("6"); });
document.getElementById("btn-7").addEventListener("click", function() { add("7"); });
document.getElementById("btn-8").addEventListener("click", function() { add("8"); });
document.getElementById("btn-9").addEventListener("click", function() { add("9"); });

// Operators
document.getElementById("btn-add").addEventListener("click", function() { add("+"); });
document.getElementById("btn-subtract").addEventListener("click", function() { add("-"); });
document.getElementById("btn-multiply").addEventListener("click", function() { add("*"); });
document.getElementById("btn-divide").addEventListener("click", function() { add("/"); });

// Decimal point
document.getElementById("btn-decimal").addEventListener("click", function() { add("."); });

// Brackets
// document.getElementById("btn-open").addEventListener("click", function() { add("("); });
// document.getElementById("btn-close").addEventListener("click", function() { add(")"); });

// Percent
document.getElementById("btn-percent").addEventListener("click", percent);

// Equals
document.getElementById("btn-equals").addEventListener("click", calculate);

// Clear
document.getElementById("btn-clear").addEventListener("click", clearDisplay);

// Delete
document.getElementById("btn-delete").addEventListener("click", deleteLast);