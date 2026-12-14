
// Step 1: Create the inventory

const inventory = [
    { code: "P-001", name: "Spiral notebook", category: "notebooks", price: 8500, stock: 12 },
    { code: "P-002", name: "HB pencil", category: "writing", price: 1200, stock: 40 },
    { code: "P-003", name: "Soft eraser", category: "writing", price: 800, stock: 3 },
    { code: "P-004", name: "Colored pencils x12", category: "art", price: 14500, stock: 0 },
    { code: "P-005", name: "30 cm ruler", category: "geometry", price: 2500, stock: 7 },
    { code: "P-006", name: "Colored paper pad", category: "art", price: 6000, stock: 4 }
];

// 1. Products that need restocking

inventory.filter(product => product.stock < 5).forEach(product => console.log(`Restock: ${product.name} (${product.stock})`));

// 2. Names of art products

console.log(inventory.filter(product => product.category === "art").map(product => product.name));

// 3. Find a product by code

console.log(inventory.find(product => product.code === "P-004").name);

// 4. Check if any product is out of stock

console.log(inventory.some(product => product.stock === 0));

// 5. Calculate total units

console.log(`Total units: ${inventory.reduce((total, product) => total + product.stock, 0)}`);

// 6. Calculate inventory value

console.log(`Inventory value: $${inventory.reduce((total, product) => total + product.price * product.stock, 0)}`);

// 7. Sort products by price

console.log([...inventory].sort((a, b) => a.price - b.price).map(product => product.name).join(" < "));
// After sorting, we use map() to extract the names and join(" < ") to combine them into a single string
// 8. Verify the original order

console.log(inventory[0].name);

