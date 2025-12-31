const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons.basic button, .buttons.scientific button");
const toggleBtn = document.getElementById("toggle");
const themeBtn = document.getElementById("theme");

let scientificMode = false;

// ✅ Load saved theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.classList.add(savedTheme);
  themeBtn.textContent = savedTheme === "dark" 
    ? "Switch to Light Theme" 
    : "Switch to Dark Theme";
} else {
  document.body.classList.add("dark");
  themeBtn.textContent = "Switch to Light Theme";
}

// ✅ Toggle theme and save preference
themeBtn.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
    localStorage.setItem("theme", "light");
    themeBtn.textContent = "Switch to Dark Theme";
  } else {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
    themeBtn.textContent = "Switch to Light Theme";
  }
});

// ✅ Toggle between modes
toggleBtn.addEventListener("click", () => {
  scientificMode = !scientificMode;
  document.querySelector(".scientific").style.display = scientificMode ? "grid" : "none";
  toggleBtn.textContent = scientificMode ? "Switch to Basic Mode" : "Switch to Scientific Mode";
});

// ✅ Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => handleInput(button.textContent, button.id));
});

// ✅ Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (!isNaN(key) || "+-*/.".includes(key)) {
    display.value += key;
  } else if (key === "Enter") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (key.toLowerCase() === "c") {
    display.value = "";
  }
});

// ✅ Function handler
function handleInput(value, id) {
  if (id === "clear") {
    display.value = "";
  } else if (value === "=") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  } else if (value === "%") {
    display.value = parseFloat(display.value) / 100;
  } else if (value === "√") {
    display.value = Math.sqrt(parseFloat(display.value));
  } else if (value === "^") {
    display.value += "**";
  } else if (value === "sin") {
    display.value = Math.sin(toRadians(parseFloat(display.value)));
  } else if (value === "cos") {
    display.value = Math.cos(toRadians(parseFloat(display.value)));
  } else if (value === "tan") {
    display.value = Math.tan(toRadians(parseFloat(display.value)));
  } else if (value === "log") {
    display.value = Math.log10(parseFloat(display.value));
  } else if (value === "ln") {
    display.value = Math.log(parseFloat(display.value));
  } else if (value === "π") {
    display.value += Math.PI;
  } else if (value === "e") {
    display.value += Math.E;
  } else {
    display.value += value;
  }
}

// ✅ Helper: convert degrees to radians
function toRadians(deg) {
  return deg * (Math.PI / 180);
}