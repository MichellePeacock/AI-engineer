// Each function below returns the wrong result.
// Find the cause, fix it, and explain the cause in a comment above the fix.

// Bug 1: should return 20
function multiply(a) {
  return a * b;
}
console.log("multiply(5, 4):", multiply(5, 4));

// Bug 2: imagine these values came from two form inputs. Should return 5.
function addInputs(first, second) {
  return first + second;
}
console.log('addInputs("2", "3"):', addInputs("2", "3"));

// Bug 3: should return "Hello, Sam"
function getGreeting(name) {
  const message = `Hello, ${name}`;
}
console.log('getGreeting("Sam"):', getGreeting("Sam"));
