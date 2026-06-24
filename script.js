// // Task 1: Employee Management System:

let employees = [
    { name: "Sharvesh", id: 101, salary: 30000 },
    { name: "Peter", id: 102, salary: 60000 }
];

for(let emp of employees){
    console.log(emp);

    if(emp.salary >= 50000){
        console.log("Employee Eligible For Bonus");
    }
    else{
        console.log("Employee Not Eligible For Bonus");
    }
}

// Task 2: Student Result Portal:

let marks = [95, 85, 75, 65, 45];

let total = 0;

for(let mark of marks){
    total += mark;
}

let percentage = total / marks.length;

console.log("Total:", total);
console.log("Percentage:", percentage);

if(percentage >= 90){
    console.log("Grade A+");
}
else if(percentage >= 80){
    console.log("Grade A");
}
else if(percentage >= 70){
    console.log("Grade B");
}
else if(percentage >= 60){
    console.log("Grade C");
}
else{
    console.log("Fail");
}

// Task 3: E-Commerce Cart:

let products = [
    {name:"Laptop", price:50000},
    {name:"Mouse", price:1000},
    {name:"Keyboard", price:2000}
];

function calculateBill(items){

    let total = 0;

    for(let product of items){
        total += product.price;
    }

    if(total > 5000){
        total = total - (total * 0.10);
        console.log("10% Discount Applied");
    }

    return total;
}

console.log("Final Bill:", calculateBill(products));

// Task 4: Login Authentication:

let username = "admin";
let password = "12345";

let login = (username=="admin" && password=="12345")
? "Login Success"
: "Invalid Credentials";

console.log(login);

// Task 5: Traffic Signal System:

let color = "Red";

switch(color){

    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Color");
}

// Task 6: ATM Withdrawal System:

let balance = 10000;
let withdraw = 5000;

if(withdraw <= balance){

    balance = balance - withdraw;

    console.log("Withdrawal Success");
    console.log("Remaining Balance:", balance);

}
else{
    console.log("Insufficient Balance");
}

// Task 7: Online Food Order:

function orderFood(callback){

    console.log("Order Received");

    callback();
}


function prepareFood(){

    console.log("Food Preparing");

    deliverFood();
}


function deliverFood(){

    console.log("Food Delivered");

}


orderFood(prepareFood);

// Task 8: Cashback Generator:

function* cashback(){

    yield "10% Cashback";
    yield "20% Cashback";
    yield "50% Cashback";
    yield "Better Luck Next Time";
}

let offer = cashback();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);

// Task 9: Hospital Patient Check:

let age = 25;
let weight = 60;


if(age > 18){

    if(weight > 50){
        console.log("Eligible For Treatment");
    }
    else{
        console.log("Not Eligible");
    }

}
else{
    console.log("Not Eligible");
}

// Task 10: Mini Employee Portal:

// let employees = [];


function addEmployee(name,id,salary){

    employees.push({
        name:name,
        id:id,
        salary:salary
    });

    console.log("Employee Added");
}


function viewEmployee(){

    for(let emp of employees){
        console.log(emp);
    }

}


function calculateBonus(id){

    let emp = employees.find(e=>e.id==id);

    if(emp){

        let bonus = emp.salary * 0.10;

        console.log("Bonus:",bonus);
    }

    else{
        console.log("Employee Not Found");
    }

}


function searchEmployee(id){

    let emp = employees.find(e=>e.id==id);

    console.log(emp || "Employee Not Found");

}


function deleteEmployee(id){

    employees = employees.filter(e=>e.id!=id);

    console.log("Employee Deleted");

}


function countEmployees(){

    console.log("Total Employees:", employees.length);

}


// Testing

addEmployee("Sharvesh",101,30000);
addEmployee("Peter",102,60000);

viewEmployee();

calculateBonus(102);

searchEmployee(101);

deleteEmployee(101);

countEmployees();