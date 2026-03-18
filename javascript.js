//Part no 1

// Total Price of Items

let price1 = 100;
let price2 = 200;
let price3 = 50;

let total = price1 + price2 + price3;
console.log("Total Price:", total);

// Discounted Price (10%)
let price = 500;
let discount = price * 0.10;
let finalPrice = price - discount;

console.log("Final Price:", finalPrice);


// Total Bill with Tax (18%)
let amount = 1000;
let tax = amount * 0.18;

let totalBill = amount + tax;
console.log("Total Bill:", totalBill);

//BMI Calculator
let weight = 60; // kg
let height = 1.6; // meters

let bmi = weight / (height * height);
console.log("BMI:", bmi);

//Monthly Salary After Tax
let salary = 50000;
let tax1 = salary * 0.10;

let netSalary = salary - tax1;
console.log("Net Salary:", netSalary);

//Average Rating
let r1 = 4, r2 = 5, r3 = 3, r4 = 4, r5 = 5;

let average = (r1 + r2 + r3 + r4 + r5) / 5;
console.log("Average Rating:", average);


//Delivery Charge Calculator
let orderAmount = 300;

let delivery;
if (orderAmount > 500) {
    delivery = 0;
} else {
    delivery = 50;
}

console.log("Delivery Charge:", delivery);


//Simple Interest
let P = 1000; // principal
let R = 5;    // rate
let T = 2;    // time

let SI = (P * R * T) / 100;
console.log("Simple Interest:", SI);


//Remaining Balance
let balance = 1000;
let withdraw = 300;

let remaining = balance - withdraw;
console.log("Remaining Balance:", remaining);

//Time Converter
let minutes = 130;

let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;

console.log(hours + " hours " + remainingMinutes + " minutes");


//part no 2

//If-Else Statements
//Login System
let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}



//Age Restriction
let age = 16;

if (age >= 18) {
    console.log("Access Allowed");
} else {
    console.log("Access Denied");
}


//Discount System
let order = 250;

if (order > 200) {
    console.log("20% Discount");
} else if (order > 100) {
    console.log("10% Discount");
} else {
    console.log("No Discount");
}


//Grade System
let marks = 75;

if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else if (marks >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

//Weather Advisory
let weather = "rainy";

if (weather === "hot") {
    console.log("Drink Water");
} else if (weather === "cold") {
    console.log("Wear Jacket");
} else if (weather === "rainy") {
    console.log("Take Umbrella");
} else {
    console.log("Normal Day");
}