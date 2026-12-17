// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachPays = (bill - leftover) / friends;

console.log("Bill:", bill);
console.log("Each pays:", eachPays);
console.log("Leftover:", leftover);

// % 2 is for even numbers
const isEven = friends % 2 === 0;   
console.log("Is friends count even?", isEven);

// both conditions must be true 
const canPay = wallet >= eachPays && bill > 0;
console.log("Can I pay:", canPay);

// prints  NaN (Not a Number) because "ten" is a word
// and Number () can not convert it to a number
console.log(Number("ten"));