//Part A...number 1

const storeName = "NYONDO General Hardware LTD";
let minimumStockLevel = 50;
let isStoreOpen = true;
let currentManagerName = "";
const closedDepartments = null;

//Part A...number 2

console.log(typeof "NYONDO General Hardware LTD");
console.log(typeof 50);
console.log(typeof true);
console.log(typeof "");
console.log(typeof null);

//Part A...number 3

//I chose to use const for storeName because the value remains constant throughout the application
//I used let for minimumStockLevel because the value changes
//I chose let for isStoreOpen due to the fact that the value can change anytime meaning the store can be either open or closed
//I chose let for currentManagerName because the manager can change anytime
//I chose const for closedDepartments because the value does not change


//Part A...number 4

let supplierInput = "  john HARDWARE  ";

let cleanSupplierName = supplierInput
  .trim()
  .toLowerCase()
  .split(" ")
  .map(word => word[0].toUpperCase() + word.slice(1))
  .join(" ");

console.log(cleanSupplierName);

//Part B...number 5

if (cleanSupplierName.length >= 2 && cleanSupplierName !== "") {
  console.log("Valid supplier name");
} else {
  console.log("Invalid supplier name");
}

//Part B...number 6

let phoneNumber = "0789476320";

if (
  (phoneNumber.startsWith("07") && phoneNumber.length === 10) ||
  (phoneNumber.startsWith("256") && phoneNumber.length === 12)
) {
  console.log("Valid Ugandan phone number");
} else {
  console.log("Invalid phone number");
}

//Part B...number 7

let product = " iron sheets - box of 20 ";

// Step 1: Trim
let trimmed = product.trim();

// Step 2: Convert to uppercase
let upper = trimmed.toUpperCase();

// Step 3: Replace – with :
let formatted = upper.replace("-", ":");

console.log(formatted);

//Part B...number 8

const category = 'ROOFING';
const itemId = 204;
const branchCode = 'KLA';

let stockCode = `NYD-${category}-${branchCode}-${itemId}`;

console.log(stockCode);

//Part C...number 9

let userRole = 'Sales Attendant';
let quantityOrdered = 30;
let sellingPriceUgx = '45000';
let costPriceUgx = 38000;



if (userRole === 'Sales Attendant') {
  console.log("Error: Not authorized to register stock");
}
else if (quantityOrdered < 10) {
  console.log("Invalid: Minimum order is 10 units");
}
else if (Number(sellingPriceUgx) <= costPriceUgx) {
  console.log("Invalid: Selling price must be greater than cost price");
}
else {
  console.log("Stock registered successfully");
}

//Part C...number 10

let isValid = (quantityOrdered >= 10) && (Number(sellingPriceUgx) > costPriceUgx);

if(isValid){
    console.log('Stock entry valid');
}else{
    console.log('Stock entry invalid')
}

//Part C...number 11

let hardwareStock = ['Iron Sheets', 'Cement Bags', 'Steel Rods', 'Paint (20L)', 'PVC Pipes'];
hardwareStock.splice(5,0,'Binding Wire');
console.log(hardwareStock);

hardwareStock.splice(0,1);
console.log(hardwareStock);

console.log(hardwareStock[0]);

console.log(hardwareStock);

branchStock = ['Nails', 'Bolts'];

allStock = hardwareStock.concat(branchStock);
console.log(allStock);













