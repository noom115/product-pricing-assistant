// Product Pricing Assistant

// Product Information
let productName = "Wireless Mouse";

let costPerUnit = 12.50;
let basePrice = 19.99;
let discountRate = 0.15;
let salesTaxRate = 0.07;
let fixedMonthlyCosts = 500;

// Pricing Calculations
let discountedPrice = basePrice * (1 - discountRate);

let finalPriceWithTax =
    discountedPrice * (1 + salesTaxRate);

let profitPerUnit =
    finalPriceWithTax - costPerUnit;

let isProfitablePerUnit =
    profitPerUnit > 0;

// Break-even Calculation
let breakEvenUnits;

if (isProfitablePerUnit) {
    breakEvenUnits =
        Math.ceil(fixedMonthlyCosts / profitPerUnit);
} else {
    breakEvenUnits = "Not achievable";
}

// Output
console.log("=== Product Pricing Assistant ===");

console.log("Product Name:", productName);

console.log(
    "Discounted Price (Before Tax): $" +
    discountedPrice.toFixed(2)
);

console.log(
    "Final Price With Tax: $" +
    finalPriceWithTax.toFixed(2)
);

console.log(
    "Profit Per Unit: $" +
    profitPerUnit.toFixed(2)
);

console.log(
    "Break-Even Units:",
    breakEvenUnits
);

console.log(
    "Per-Unit Profitability:",
    isProfitablePerUnit
);