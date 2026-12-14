
// Step 1: Create the product object

const product = {
    code: "P-001",
    name: "Spiral notebook",
    price: 8500,
    stock: 12,
    category: "notebooks",
    supplier: {
        name: "North Distributor",
        phone: "604 444 1234"
    },
    describe() {
        return `${this.name} (${this.code}) - $${this.price} - ${this.stock} units`;
    }
};

// Step 2: Read properties

console.log(product.name);

const field = "category";
console.log(product[field]);

console.log(product.supplier.name);

// Step 3: Modify and add properties

product.price = 9000;
product.color = "blue";

// Step 4: Check properties

console.log(product.describe());
console.log("stock" in product);
console.log(product.discount);

// Step 5: Iterate through the object

// The for...in loop iterates through an object's enumerable property keys.
for (const key in product) {
    // I only want to display basic product properties, skipping nested objects and methods.
    if (
        typeof product[key] === "function" ||
        typeof product[key] === "object"
    ) {
        // skips the current iteration.
        continue;
    }

    console.log(`${key}: ${product[key]}`);
}

// Step 6: Reference vs. copy

const alias = product;
alias.stock = 5;

// Prediction: 5, because both variables reference the same object.
console.log(product.stock);

const copy = { ...product };
copy.stock = 100;

// Prediction: 5, because copy is a different object.
console.log(product.stock);
console.log(copy.stock)
console.log(copy)

// Changing alias.stock affects product because both variables
// reference the same object in memory.

// Changing copy.stock does not affect product because the spread
// operator creates a new object with its own top-level properties.
