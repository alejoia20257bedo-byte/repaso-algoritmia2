
// Part A: Discounts

const quantity = 12;
let percentage;

if (quantity >= 10) {
    percentage = 15;
} else if (quantity >= 5) {
    percentage = 10;
} else {
    percentage = 0;
}

const type = quantity >= 10 ? "wholesale" : "retail";

console.log(
    `Quantity: ${quantity} | Discount: ${percentage}% | ${type} purchase`
);

// Part B: Weekly inventory

let stock = 50;
const dailySale = 8;
let totalSold = 0;

for (let day = 1; day <= 7; day++) {
    if (stock < dailySale) {
        console.log(
            `Day ${day}: Insufficient stock (${stock}). Restocking required!`
        );
        break;
    }

    stock -= dailySale;
    totalSold += dailySale;

    console.log(
        `Day ${day}: Sold ${dailySale}, remaining ${stock}`
    );
}

console.log(`Total sold: ${totalSold}`);
