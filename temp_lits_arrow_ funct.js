// TODO: Create a multiline string using template literals
const note = `Remember to grab:
- Milk
- Eggs
- Coffee`;
// TODO: Create a function that uses template literals for HTML generation
function renderButton(label, color) {
  return `<button style="background-color: ${color};">${label}</button>`;
}
// TODO: Convert regular functions to arrow functions
const multiply = (x, y) => x * y;
const getFullName = (first, last) => `${first} ${last}`;
const isEven = (n) => n % 2 === 0;

// TODO: Use arrow functions with array methods
const scores = 0

const curvedScores = scores.map(score => score + 5);
const passingScores = scores.filter(score => score >= 80);
const totalScore = scores.reduce((total, score) => total + score, 0);