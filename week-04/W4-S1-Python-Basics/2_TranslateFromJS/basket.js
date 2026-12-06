// From week 2: a basket calculator
const price = 12.5;
const quantity = 3;
const vatRate = 0.2;

function lineTotal(price, quantity) {
  return price * quantity;
}

const subtotal = lineTotal(price, quantity);
const vat = subtotal * vatRate;
const total = subtotal + vat;

console.log(`${quantity} x £${price.toFixed(2)} = £${subtotal.toFixed(2)} + VAT £${vat.toFixed(2)} = £${total.toFixed(2)}`);
