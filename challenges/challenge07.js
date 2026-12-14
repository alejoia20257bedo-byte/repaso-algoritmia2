
// Step 1: Create the Product class

class Product {
    constructor(code, name, price, stock) {
        this.code = code;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    describe() {
        return `${this.code} | ${this.name} | $${this.price} | ${this.stock} units`;
    }

    isAvailable() {
        return this.stock > 0;
    }

    sell(quantity) {
        if (quantity > this.stock) {
            throw new Error(
                `Insufficient stock of ${this.name}: ${this.stock} available`
            );
        }

        this.stock -= quantity;

        return this.stock;
    }
}

// Step 2: Create instances

const notebook = new Product("P-001", "Spiral notebook", 8500, 12);
const pencil = new Product("P-002", "HB pencil", 1200, 40);
const coloredPencils = new Product("P-004", "Colored pencils x12", 14500, 0);

// Step 3: Test the methods

console.log(notebook.describe());
console.log(pencil.describe());
console.log(coloredPencils.describe());

console.log(notebook.sell(2));
console.log(pencil.stock);

try {
    coloredPencils.sell(1);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

// Step 4: Filter available products

const catalog = [notebook, pencil, coloredPencils];

console.log(
    catalog
        .filter(product => product.isAvailable())
        .map(product => product.name)
);