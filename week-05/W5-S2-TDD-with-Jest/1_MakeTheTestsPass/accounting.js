// VAT calculator. There are three bugs in this file.
// The tests in tests/accounting.test.js are correct: fix this file until they pass.

const MESSAGE = "Amount and VAT rate must be numbers";

function check(amount, rate) {
  if (typeof amount !== "number" || typeof rate !== "number") {
    throw new Error(MESSAGE);
  }
}

// Round to 2 decimal places (pennies)
function round2(value) {
  return Math.round(value * 100) / 100;
}

function calculateGross(amount, rate = 0.2) {
  check(amount, rate);
  return round2(amount + amount * 0.2);
}

function calculateNet(amount, rate = 0.2) {
  check(amount, rate);
  return round2(amount * (1 - rate));
}

function calculateVAT(amount, rate = 0.2) {
  return round2(amount * rate);
}

module.exports = { calculateGross, calculateNet, calculateVAT };
