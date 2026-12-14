
// Step 1: Calculation functions

function calculateSubtotal(price, quantity) {
    return price * quantity;
}

function getDiscountPercentage(quantity) {
    if (quantity >= 10) {
        return 15;
    } else if (quantity >= 5) {
        return 10;
    } else {
        return 0;
    }
}

function calculateTotal(price, quantity) {
    const subtotal = calculateSubtotal(price, quantity);
    const percentage = getDiscountPercentage(quantity);
    const discount = Math.round(subtotal * percentage / 100);
    // base, represents the amount the customer must pay after applying the discount but before adding taxes
    const base = subtotal - discount;
    // VAT stands for Value Added Tax. In this exercise, the tax rate is 19%
    const vat = Math.round(base * 0.19);

    return base + vat;
}

const formatPesos = (value) => `$${value}`; // returns its result


// Step 2: Validate quantity

function validateQuantity(quantity) {
    if (typeof quantity !== "number") {
        // Intentionally raise an exception, new Error() Create an error object
        throw new Error("Quantity must be a number");
    }

    if (quantity <= 0) {
        throw new Error("Quantity must be greater than 0");
    }
}

// Step 3: Process sales safely

function sellSafely(price, quantity) {
    // 	Execute code that might fail.
    try {
        validateQuantity(quantity);

        const total = calculateTotal(price, quantity);

        console.log(`Sale successful: ${formatPesos(total)}`);
        // Handle the exception.
    } catch (error) {
        console.log(`Sale rejected: ${error.message}`);
        // error.message	Access the error's descriptive message.
    }
}

// Step 4: Test cases

sellSafely(8500, 3);
sellSafely(2000, 6);
sellSafely(8500, "3");
sellSafely(8500, 0);
