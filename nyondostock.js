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

//Part D...number 12

function calculateSaleAmount(quantityInUnits, pricePerUnit) {
    if (typeof quantityInUnits !== 'number' || typeof pricePerUnit !== 'number' || 
        quantityInUnits < 0 || pricePerUnit < 0) {
        return "Invalid input";
    }
    return quantityInUnits * pricePerUnit;
}

//Part D...number 13


//Part D...number 14

function getUserPermissions(role) {
    switch (role) {
        case 'Store Manager':
            return "stock_and_pricing";
        case 'Sales Attendant':
            return "sales_and_receipts";
        case 'Accounts/Admin':
            return "full_reports";
        default:
            return "unauthorized";
    }
}
console.log(getUserPermissions('Store Manager'));

//Part D...number 15

function createSaleRecord(itemName, quantity, buyerContact, amountPaid){
  receiptId: 4827;
itemName: 'Cement'
quantityInUnits: 50;
buyerContact: '07036452876';
amountPaid: 20000;
saleDate: "2026-04-15T17:04:00.000Z";
isCredit: false
}

// Test call
const testSale = createSaleRecord("Cement", 50,'07036452876', 20000);

// Add branch property using dot notation
testSale.branch = "Kampala Main";

// Change isCredit to true
testSale.isCredit = true;

// Add dueDate property using bracket notation
testSale["dueDate"] = "2026-04-15";

// Log all property names
console.log(Object.keys(testSale));


//Part D...number 16

const weeklyDeposits = [50000, 120000, 75000, 200000, 45000, 90000, 110000];
let totalDeposits = 0;

for (let i = 0; i < weeklyDeposits.length; i++) {
    totalDeposits += weeklyDeposits[i];
}

const averageDeposit = totalDeposits / weeklyDeposits.length;

console.log("--- Deposit Report ---");
console.log("Total Weekly Deposits: UGX", totalDeposits);
console.log("Average Daily Deposit: UGX", averageDeposit.toFixed(2));

//Part E...number 17

let procurementRecords = [
    {
        id: 1,
        supplierName: "ABC Suppliers",
        itemName: "Cement Bags",
        quantityInUnits: 100,
        costInUgx: 2000000,
        deliveryDate: new Date("2024-03-01")
    },
    {
        id: 2,
        supplierName: "BuildMart",
        itemName: "Iron Sheets",
        quantityInUnits: 40,
        costInUgx: 1200000,
        deliveryDate: new Date("2024-03-05")
    },
    {
        id: 3,
        supplierName: "Steel Co",
        itemName: "Steel Rods",
        quantityInUnits: 60,
        costInUgx: 1500000,
        deliveryDate: new Date("2024-03-10")
    },
    {
        id: 4,
        supplierName: "Paint World",
        itemName: "Paint (20L)",
        quantityInUnits: 30,
        costInUgx: 900000,
        deliveryDate: new Date("2024-03-12")
    },
    {
        id: 5,
        supplierName: "Pipe Center",
        itemName: "PVC Pipes",
        quantityInUnits: 80,
        costInUgx: 1600000,
        deliveryDate: new Date("2024-03-15")
    },
    {
        id: 6,
        supplierName: "Hardware Hub",
        itemName: "Nails",
        quantityInUnits: 200,
        costInUgx: 500000,
        deliveryDate: new Date("2024-03-18")
    }
];

//Part E...number 17

let recordsWithCostPerUnit = procurementRecords.map(record => {
    return {
        ...record,
        costPerUnit: record.costInUgx / record.quantityInUnits
    };
});

console.log(recordsWithCostPerUnit);

//Part E...number 18

let bulkOrders = procurementRecords.filter(record => record.quantityInUnits >= 50);

console.log(bulkOrders);
console.log("Total bulk orders:", bulkOrders.length);

//Part E...number 19

let totalQuantity = procurementRecords.reduce((sum, record) => {
    return sum + record.quantityInUnits;
}, 0);

let totalCost = procurementRecords.reduce((sum, record) => {
    return sum + record.costInUgx;
}, 0);

console.log(`Total Quantity Procured: ${totalQuantity}`);
console.log(`Total Cost: UGX ${totalCost}`);

//Number 20 a)..

function getUniqueSuppliers(records) {
    let supplierSet = new Set();

    records.forEach(record => {
        supplierSet.add(record.supplierName);
    });

    return Array.from(supplierSet);
}

console.log(getUniqueSuppliers(procurementRecords));

//Number 20 b)...

let nyondoPriceList = new Map([
    ["Cement Bags", 20000],
    ["Iron Sheets", 30000],
    ["Steel Rods", 25000],
    ["Paint (20L)", 45000],
    ["PVC Pipes", 15000]
]);

function calculateSaleTotal(itemName, quantityInUnits) {
    if (!nyondoPriceList.has(itemName)) {
        return "Item not found";
    }

    let price = nyondoPriceList.get(itemName);
    return price * quantityInUnits;
}


console.log(calculateSaleTotal("Cement Bags", 5));

nyondoPriceList.forEach((price, item) => {
    console.log(`${item}: UGX ${price}`);
});















