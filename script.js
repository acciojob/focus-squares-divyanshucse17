// script.js

// Get all squares
const squares = document.querySelectorAll(".square");

// Colors
const lavender = "#E6E6FA";
const coffee = "#6F4E37";

// Loop through each square
squares.forEach((square, index) => {
  square.addEventListener("mouseenter", () => {
    squares.forEach((s, i) => {
      // hovered square stays lavender, others turn coffee
      s.style.backgroundColor = i === index ? lavender : coffee;
    });
  });

  square.addEventListener("mouseleave", () => {
    // reset all squares to lavender when mouse leaves
    squares.forEach(s => (s.style.backgroundColor = lavender));
  });
});
