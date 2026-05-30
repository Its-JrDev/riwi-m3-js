// -----------------------------
// TASK 1 - CREATE PRODUCT OBJECTS
// -----------------------------

// List of products
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 2500,
    category: "Technology"
  },
  {
    id: 2,
    name: "Headphones",
    price: 120,
    category: "Accessories"
  },
  {
    id: 3,
    name: "Keyboard",
    price: 90,
    category: "Accessories"
  }
];


// -----------------------------
// TASK 5 - PRODUCT VALIDATION
// -----------------------------

// Function to check if a product has valid data
function validateProduct(product) {
  return (
    product.id !== undefined &&
    typeof product.name === "string" &&
    product.name.trim() !== "" &&
    typeof product.price === "number" &&
    product.price > 0
  );
}

console.log("=== PRODUCT VALIDATION ===");

products.forEach((product) => {
  if (validateProduct(product)) {
    console.log(`"${product.name}" is valid.`);
  } else {
    console.log("Invalid product found:", product);
  }
});


// -----------------------------
// TASK 2 - WORKING WITH A SET
// -----------------------------

// A Set automatically removes duplicated values
const numbers = new Set([1, 2, 2, 3, 4, 4, 5]);

console.log("\n=== ORIGINAL SET ===");
console.log(numbers);

// Add a new number
numbers.add(6);

console.log("\nAdded number 6:");
console.log(numbers);

// Check if a number exists
console.log("\nDoes the Set contain number 3?");
console.log(numbers.has(3));

// Remove a number
numbers.delete(2);

console.log("\nSet after deleting number 2:");
console.log(numbers);

// Loop through the Set
console.log("\n=== LOOPING THROUGH THE SET ===");

for (const value of numbers) {
  console.log(value);
}


// -----------------------------
// TASK 3 - CREATE A MAP
// -----------------------------

// Map to connect product category with product name
const productCategories = new Map();

products.forEach((product) => {
  productCategories.set(product.category, product.name);
});


// -----------------------------
// TASK 4 - ITERATING DATA
// -----------------------------

// Using for...in with objects
console.log("\n=== PRODUCT DETAILS ===");

products.forEach((product) => {
  for (const key in product) {
    console.log(`${key}: ${product[key]}`);
  }

  console.log("----------------");
});


// Using for...of with Set
console.log("\n=== VALUES INSIDE THE SET ===");

for (const number of numbers) {
  console.log(number);
}


// Using forEach() with Map
console.log("\n=== CATEGORY MAP ===");

productCategories.forEach((value, key) => {
  console.log(`${key} -> ${value}`);
});


// -----------------------------
// OBJECT METHODS
// -----------------------------

console.log("\n=== Object.keys() ===");
console.log(Object.keys(products[0]));

console.log("\n=== Object.values() ===");
console.log(Object.values(products[0]));

console.log("\n=== Object.entries() ===");
console.log(Object.entries(products[0]));


// -----------------------------
// FINAL TESTS
// -----------------------------

console.log("\n=== FULL PRODUCT LIST ===");
console.log(products);

console.log("\n=== UNIQUE NUMBERS ===");
console.log(numbers);

console.log("\n=== PRODUCT CATEGORIES ===");

productCategories.forEach((product, category) => {
  console.log(`${category}: ${product}`);
});