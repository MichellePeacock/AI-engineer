// TODO 1: create an array called orders with at least four order objects.
// Each order has: customer (string), type (string), milk (boolean), price (number)
const orders = [
  { customer: "Alice", type: "latte", milk: true, price: 3.2 },
  // add more here
];

// TODO 2: printOrders(list) logs one line per order, e.g.
// Customer: Alice, Coffee: latte, Milk: Yes
function printOrders(list) {
}

// TODO 3: orderTotal(list) returns the sum of all the prices
function orderTotal(list) {
}

printOrders(orders);
console.log("Total:", orderTotal(orders));

// Edge cases: both should work with an empty array
printOrders([]);
console.log("Empty total:", orderTotal([]));
