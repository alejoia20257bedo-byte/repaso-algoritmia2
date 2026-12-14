// Step 1: Variables
const name = "Spiral notebook";
const price = 8500;
let stock = 12;
const available = true;

// Step 2: Product information
console.log(`Product: ${name}`);
console.log(`Price: $${price}`);
console.log(`Stock: ${stock} units`);

// Step 3: Data types
console.log(`typeof name: ${typeof name}`);
console.log(`typeof price: ${typeof price}`);
console.log(`typeof available: ${typeof available}`);

// Step 4: Purchase calculations
const quantity = 3;
const subtotal = price * quantity;
const vat = Math.round(subtotal * 0.19);
const total = subtotal + vat;

console.log(`Subtotal: $${subtotal}`);
console.log(`VAT: $${vat}`);
console.log(`Total: $${total}`);

// Step 5: Update stock
stock -= quantity;

console.log(`Stock after the sale: ${stock}`);

// Step 6: Organize notebooks into boxes
const boxCapacity = 5;
const fullBoxes = Math.floor(stock / boxCapacity);
const looseNotebooks = stock % boxCapacity;

console.log(`Full boxes: ${fullBoxes}`);
console.log(`Loose notebooks: ${looseNotebooks}`);

// Step 7: Free shipping eligibility
const isFrequentCustomer = true;
const freeShipping = total >= 50000 || isFrequentCustomer;

console.log(`Free shipping?: ${freeShipping}`);

// Step 8: Predictions and type coercion

// Prediction: "53" (string concatenation)
console.log(`"5" + 3 -> ${"5" + 3}`);

// Prediction: 15 (numeric conversion)
console.log(`"5" * 3 -> ${"5" * 3}`);

// Prediction: false (different data types)
console.log(`"8500" === 8500 -> ${"8500" === 8500}`);