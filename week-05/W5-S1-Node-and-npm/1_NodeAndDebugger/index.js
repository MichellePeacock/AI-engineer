// Prints the first n Fibonacci numbers.
function fibonacci(n) {
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// TODO 1: read the count from process.argv[2], defaulting to 10
// TODO 2: if it isn't a whole number from 1 to 40, print an error and process.exit(1)
const count = 10;

for (let i = 0; i < count; i++) {
  console.log(fibonacci(i));
}

// What did the call stack show when you stepped into fibonacci?
//
