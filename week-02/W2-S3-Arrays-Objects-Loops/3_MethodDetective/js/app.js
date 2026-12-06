// Write your PREDICTION after each line BEFORE running the page.
// Then run it, mark your prediction right or wrong, and explain the method in one line.

const person = { name: "Alice", age: 30, city: "Leeds" };
console.log(Object.keys(person));      // prediction:
console.log(Object.values(person));    // prediction:

const fruits = ["apple", "banana"];
fruits.push("orange");
console.log(fruits);                   // prediction:

const popped = fruits.pop();
console.log(popped, fruits);           // prediction:

const shifted = fruits.shift();
console.log(shifted, fruits);          // prediction:

const vegetables = ["carrot", "potato"];
const food = fruits.concat(vegetables);
console.log(food);                     // prediction:

console.log(food.indexOf("banana"));   // prediction:
console.log(food.includes("apple"));   // prediction:
console.log(food.filter(f => f.length > 5));        // prediction:
console.log(food.map(f => f.toUpperCase()));        // prediction:
console.log(food.find(f => f.startsWith("p")));     // prediction:

const sentence = "  Learning JavaScript is fun  ";
console.log(sentence.trim());                       // prediction:
console.log(sentence.trim().split(" "));            // prediction:
console.log(sentence.includes("Java"));             // prediction:

// Which of the methods above changed the original array? List them here:
