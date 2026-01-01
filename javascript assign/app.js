// Question 1:
let itemName = "laptop";
const itemPrice = 999.99;
let isAvailable = true;

console.log(itemName, itemPrice, isAvailable);

//  Question 2:
let remainder = 27 % 4;
let square = 12 ** 2;

let increment = 8;
increment++;

let decrement = 15;
decrement -= 2;

console.log(remainder, square, increment, decrement);

// Question 3 :
let firstName = "alex";
let lastName = "SMITH";

let fullName = firstName + " " + lastName;
let properName =
  fullName[0].toUpperCase() + fullName.slice(1).toLowerCase();

console.log(properName);
console.log(properName.length);

//  Question 4 :
let temperature = 25;

if (temperature > 30) {
  console.log("hot day");
} else if (temperature >= 20 && temperature <= 30) {
  console.log("pleasant day");
} else {
  console.log("cold day");
}

//  Question 5:
console.log(15 == "15");
console.log(20 > 15 && 20 < 25);
console.log(10 !== "10" || 5 > 3);

//  Question 6 :
let colors = ["red", "green", "blue"];
colors.push("yellow");
colors.shift();
colors.splice(1, 0, "purple");

console.log(colors);
console.log(colors.length);

// Question 7 :
let fruits = ["apple", "banana", "cherry", "date", "elderberry"];

fruits.splice(2, 1);
fruits.splice(2, 1, "dragonfruit");

let middleFruits = fruits.slice(1, 4);
console.log(middleFruits);

//  Question 8 :
let sumQ8 = 0;

for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;

  if (i === 8) {
    sumQ8 += i;
    console.log(i);
    break;
  }

  console.log(i);
  sumQ8 += i;
}

console.log("Sum =", sumQ8);

// Question 9 :
for (let row = 1; row <= 5; row++) {
  let stars = "";
  for (let col = 1; col <= row; col++) {
    stars += "*";
  }
  console.log(stars);
}

//  Question 10 :
let text = "The quick brown fox jumps over the lazy dog";

console.log(text.indexOf("fox"));
console.log(text.slice(10, 19));
console.log(text.includes("dog"));
console.log(text.charAt(10));

//  Question 11 :
let sentence = "I love JavaScript and JavaScript is awesome";

console.log(sentence.replace("JavaScript", "coding"));
console.log(sentence.replace(/JavaScript/g, "JS"));
console.log(sentence.replace("awesome", "AWESOME"));

//  Question 12 :
let num = 123.456789;

console.log(num.toFixed(2));
console.log(Math.round(num));
console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(num.toFixed(4));

//  Question 13 :
console.log(Math.floor(Math.random() * 100) + 1);
console.log(Math.random().toFixed(3));
console.log(Math.floor(Math.random() * (75 - 50 + 1)) + 50);

//  Question 14 :
console.log(Number("123"));
console.log(parseFloat("45.67"));
console.log(String(789));

let boolValue = Boolean("true");
console.log(boolValue, typeof boolValue);

//  Question 15 :
let now = new Date();

let year = now.getFullYear();
let month = now.getMonth();
let day = now.getDate();

console.log(year, month, day);
console.log(now.getHours());

let formattedDate =
  year + "-" +
  String(month + 1).padStart(2, "0") + "-" +
  String(day).padStart(2, "0");

console.log(formattedDate);

let christmas = new Date(2024, 11, 25);
console.log(christmas);

//  Question 16 :
function calculate(a, b, operator) {
  if (operator === "/" && b === 0) {
    return "Error: Division by zero";
  }

  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    default: return "Invalid operator";
  }
}

console.log(calculate(10, 5, "+"));
console.log(calculate(10, 0, "/"));

//  Question 17:
let globalCounter = 0;

function incrementCounter() {
  let localCounter = 0;
  localCounter++;
  globalCounter++;

  console.log("Local:", localCounter);
  console.log("Global:", globalCounter);
}

incrementCounter();
incrementCounter();

// Question 18:
function getDayName(num) {
  switch (num) {
    case 0: return "Sunday";
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    default: return "Invalid day";
  }
}

console.log(getDayName(3));

//  Question 19:
let count = 10;
while (count >= 1) {
  console.log(count);
  count--;
}
console.log("Blast off!");

let n = 5;
let factorial = 1;
while (n > 0) {
  factorial *= n;
  n--;
}
console.log("Factorial of 5:", factorial);

// Question 20 :
let enteredPassword = "";
let attempts = 0;

do {
  attempts++;
  enteredPassword = attempts === 4 ? "secret123" : "wrong";
  console.log("Attempt:", attempts);
} while (enteredPassword !== "secret123" && attempts < 5);

console.log(
  enteredPassword === "secret123" ? "Access Granted" : "Access Denied"
);

//  Question 21 
(function () {
  let numbers = [12, 45, 78, 23, 56, 89, 34];

  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) max = numbers[i];
  }
  console.log("Max:", max);

  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log("Average:", sum / numbers.length);

  let above50 = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) above50.push(numbers[i]);
  }
  console.log("Above 50:", above50);

  let reversed = [];
  for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
  }
  console.log("Reversed:", reversed);
})();

//  Question 22 :
function handleClick() {
  let input = document.getElementById("username");
  let greeting = document.getElementById("greeting");

  if (input.value === "") {
    alert("Username cannot be empty");
  } else {
    greeting.innerText = "Welcome, " + input.value + "!";
    input.value = "";
  }
}

//Question 23: 
(function () {
  function validateForm(email, password) {
    if (!email.includes("@")) {
      return { valid: false, error: "Invalid email: '@' missing" };
    }

    if (password.length < 8) {
      return { valid: false, error: "Password must be at least 8 characters" };
    }

    return { valid: true };
  }

  // Test cases
  console.log(validateForm("test@gmail.com", "password123")); // true
  console.log(validateForm("testgmail.com", "password123"));  // email error
  console.log(validateForm("test@gmail.com", "pass"));        // password error
})();

//Question 24: Temperature Converter
(function () {
  function convertTemperature(temp, unit) {
    let result;

    if (unit === "C") {
      result = (temp * 9 / 5) + 32;
    } else if (unit === "F") {
      result = (temp - 32) * 5 / 9;
    } else {
      return "Invalid unit";
    }

    return result.toFixed(1);
  }

  // Test cases
  console.log(convertTemperature(25, "C")); // 77.0
  console.log(convertTemperature(77, "F")); // 25.0
})();

//Question 25: Shopping Cart Array Operations
(function () {
  let cart = [];

  function addItem(name, price) {
    cart.push({ name, price });
  }

  function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
  }

  function calculateTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      total += cart[i].price;
    }
    return total;
  }

  function applyDiscount(percent) {
    let total = calculateTotal();
    return total - (total * percent / 100);
  }

  function listItems() {
    return cart.map(item => item.name);
  }

  // Test
  addItem("Laptop", 1000);
  addItem("Mouse", 50);
  addItem("Keyboard", 150);

  console.log("Items:", listItems());
  console.log("Total:", calculateTotal());
  console.log("After 10% discount:", applyDiscount(10));

  removeItem("Mouse");
  console.log("After remove:", listItems());
})();
