const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const gradientBox = document.getElementById("gradientBox");
const codeDisplay = document.getElementById("codeDisplay");
const copyMsg = document.getElementById("copyMsg");

function updateGradient() {
  const colorA = color1.value;
  const colorB = color2.value;
  const gradient = `linear-gradient(to right, ${colorA}, ${colorB})`;

  gradientBox.style.background = gradient;
  codeDisplay.textContent = gradient;
  copyMsg.textContent = "";
}

function copyCode() {
  navigator.clipboard.writeText(codeDisplay.textContent);
  copyMsg.textContent = "Copied!";
}

color1.addEventListener("input", updateGradient);
color2.addEventListener("input", updateGradient);

updateGradient(); // Initial load