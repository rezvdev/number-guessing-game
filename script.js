const target = Math.floor(Math.random() * 15) + 1;
let guess;
while (guess !== target) {
  guess = +prompt("Let's guess the number from 1-15:");
  if (guess > target) alert(`Lower than ${guess}`);
  if (guess < target) alert(`Higher than ${guess}`);
  if (guess === target) alert(`Exactly, good job!`);
}