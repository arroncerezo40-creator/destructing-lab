console.log("%c=== JavaScript Destructuring Lab ===", "color: blue; font-size: 16px;");

// ======================
// 1. Array Destructuring
// ======================
console.log("\n1. ARRAY DESTRUCTURING");

const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

// Basic destructuring
const [first, second, third] = colors;
console.log("First three colors:", first, second, third);

// Skipping elements
const [primary, , tertiary] = colors;
console.log("Primary & Tertiary:", primary, tertiary);

// Rest operator
const [firstColor, ...remainingColors] = colors;
console.log("First color:", firstColor);
console.log("Remaining colors:", remainingColors);


// ======================
// 2. Object Destructuring
// ======================
console.log("\n2. OBJECT DESTRUCTURING");

const user = {
  id: 101,
  name: "Frieren",
  email: "frieren@example.com",
  role: "Mage",
  level: 99,
  address: {
    city: "Tarlac City",
    country: "Philippines"
  }
};

// Basic object destructuring
const { name, email, role } = user;
console.log("User Info:", name, email, role);

// Renaming variables
const { name: userName, level: userLevel } = user;
console.log("Renamed:", userName, userLevel);

// Default values
const { city, country, status = "Active" } = user.address;
console.log("Address:", city, country, "| Status:", status);


// ======================
// 3. Advanced Destructuring
// ======================
console.log("\n3. ADVANCED DESTRUCTURING");

// Nested destructuring
const { address: { city: userCity, country: userCountry } } = user;
console.log("Nested Destructuring:", userCity, userCountry);

// Combining array + object destructuring
const fruits = [
  { name: "Apple", color: "Red", price: 50 },
  { name: "Banana", color: "Yellow", price: 30 }
];

const [{ name: fruit1 }, { name: fruit2 }] = fruits;
console.log("Fruits:", fruit1, fruit2);


// ======================
// 4. Destructuring in Functions
// ======================
console.log("\n4. DESTRUCTURING IN FUNCTIONS");

// Function parameter destructuring
function displayUser({ name, role, level = 1 }) {
  console.log(`👤 ${name} is a ${role} at level ${level}`);
}

displayUser(user);

// Function with array destructuring
function printFirstAndLast([first, ...rest]) {
  console.log("First:", first);
  console.log("Last:", rest[rest.length - 1]);
}

printFirstAndLast(["A", "B", "C", "D", "E"]);

// Default parameters with destructuring
function createCharacter({ name = "Unknown", role = "Adventurer", level = 1 }) {
  console.log(`Character Created: ${name} - ${role} (Lv.${level})`);
}

createCharacter({ name: "Goblin Slayer" });
createCharacter({});

console.log("\n%c✅ Destructuring Lab Completed Successfully!", "color: green; font-size: 14px;");