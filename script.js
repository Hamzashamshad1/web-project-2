// Select button and all palette boxes
const generateBtn = document.getElementById("generate patellete");
const colorBoxes = document.querySelectorAll(".colorbox");

// Function to generate random hex color
function getRandomColor() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return "#" + hex.padStart(6, "0");
}

// Update all boxes with random colors
function generatePalette() {
  colorBoxes.forEach((box) => {
    const colorDiv = box.querySelector(".color");
    const hexSpan = box.querySelector(".hexvalue");
    const newColor = getRandomColor();

    // Set background and hex text
    colorDiv.style.backgroundColor = newColor;
    hexSpan.textContent = newColor;

    // Copy feature
    const copyBtn = box.querySelector(".copy-btn");
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(newColor);
      alert(`Copied ${newColor} to clipboard!`);
    };
  });
}

// Event listener on button
generateBtn.addEventListener("click", generatePalette);

// Generate colors on first load
generatePalette();
