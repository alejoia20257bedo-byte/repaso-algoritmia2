
// Step 1: Create the inventory

const inventory = [
    { code: "P-001", name: "Spiral notebook", category: "notebooks", price: 8500, stock: 12 },
    { code: "P-002", name: "HB pencil", category: "writing", price: 1200, stock: 40 },
    { code: "P-003", name: "Soft eraser", category: "writing", price: 800, stock: 3 },
    { code: "P-004", name: "Colored pencils x12", category: "art", price: 14500, stock: 0 },
    { code: "P-005", name: "30 cm ruler", category: "geometry", price: 2500, stock: 7 },
    { code: "P-006", name: "Colored paper pad", category: "art", price: 6000, stock: 4 }
];

// Step 2: List all products

// Use it when you need the index
for (let i = 0; i < inventory.length; i++) {
    const product = inventory[i];

    console.log(
        `${i}. ${product.code} | ${product.name} | $${product.price} | ${product.stock} units`
    );
}

// Step 3: Calculate total stock

let totalUnits = 0;

// Use it when you only need the element itself
for (const product of inventory) {
    totalUnits += product.stock;
}

console.log(`Total units: ${totalUnits}`);

// Step 4: Find the most expensive product

let mostExpensive = inventory[0];

for (let i = 1; i < inventory.length; i++) {
    const product = inventory[i];

    if (product.price > mostExpensive.price) {
        mostExpensive = product;
    }
}

console.log(
    `Most expensive: ${mostExpensive.name} ($${mostExpensive.price})`
);

// Step 5: Search for a product by code

function searchByCode(inventory, code) {
    for (const product of inventory) {
        if (product.code === code) {
            return product;
        }
    }

    return null;
}

// Step 6: Obtain out-of-stock products

function getOutOfStock(inventory) {
    const outOfStock = [];

    for (const product of inventory) {
        if (product.stock === 0) {
            outOfStock.push(product.name);
        }
    }

    return outOfStock;
}

// Step 7: Test cases

console.log(searchByCode(inventory, "P-005").name);
console.log(searchByCode(inventory, "P-999"));
console.log(getOutOfStock(inventory));
