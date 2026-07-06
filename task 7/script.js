//TASK 1 - STUDENT MANAGEMENT SYSTEM

console.log("\n===== TASK 1: STUDENT MANAGEMENT SYSTEM =====");
 
let students = [
  { name: "sneha", id: 101, mark: 85 },
  { name: "John", id: 102, mark: 45 },
  { name: "Arun", id: 103, mark: 25 },
];

console.log("1. All students:");
students.forEach((s) => console.log(s));

console.log("\n2. Student names:");
students.forEach((s) => console.log(s.name));

console.log("\n3. Student with ID 102:");
let student102 = students.find((s) => s.id === 102);
console.log(student102);

console.log("\n4. Passed students (mark >= 35):");
students.forEach((s) => {
  if (s.mark >= 35) {
    console.log(`${s.name} - Passed (${s.mark})`);
  }
});

console.log("\n5. Total students:", students.length);

//TASK 2 - EMPLOYEE SALARY SYSTEM

console.log("\n===== TASK 2: EMPLOYEE SALARY SYSTEM =====");
 
let employees = [
  { name: "sneha", salary: 30000 },
  { name: "John", salary: 45000 },
  { name: "Arun", salary: 60000 },
];

let highestSalary = employees[0].salary;
for (let i = 1; i < employees.length; i++) {
  if (employees[i].salary > highestSalary) {
    highestSalary = employees[i].salary;
  }
}
console.log("1. Highest salary:", highestSalary);
 
let lowestSalary = employees[0].salary;
for (let i = 1; i < employees.length; i++) {
  if (employees[i].salary < lowestSalary) {
    lowestSalary = employees[i].salary;
  }
}
console.log("2. Lowest salary:", lowestSalary);

employees.forEach((emp) => {
  emp.salary += 5000;
});
console.log("3. Employees after ₹5000 bonus:", employees);
 
let totalSalary = 0;
employees.forEach((emp) => (totalSalary += emp.salary));
console.log("4. Total salary:", totalSalary);
 
console.log("5. Employees earning above ₹40,000:");
employees.forEach((emp) => {
  if (emp.salary > 40000) {
    console.log(emp.name, "-", emp.salary);
  }
});

//TASK 3 - SHOPPING CART

console.log("\n===== TASK 3: SHOPPING CART =====");
 
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
];

console.log("1. Product names:");
products.forEach((p) => console.log(p.name));
 
let totalBill = 0;
products.forEach((p) => (totalBill += p.price));
console.log("2. Total bill:", totalBill);

let mouse = products.find((p) => p.name === "Mouse");
console.log("3. Search 'Mouse':", mouse);

let discount = totalBill * 0.1;
console.log("4. Discount (10%):", discount);
 
let finalBill = totalBill - discount;
console.log("5. Final bill:", finalBill);

//task 4 - Bank account 

console.log("\n TASK 4: BANK ACCOUNT");
 
let account = {
  name: "sneha",
  balance: 50000,
};


account.balance += 10000;
console.log("1. After deposit of ₹10,000:", account.balance);


account.balance -= 5000;
console.log("2. After withdraw of ₹5,000:", account.balance);

console.log("3. Current balance:", account.balance);


if (account.balance < 20000) {
  console.log("4. Balance is below ₹20,000");
} else {
  console.log("4. Balance is NOT below ₹20,000");
}

console.log("5. Account details:", account);

//task 5 - company login 

let username = prompt("Enter Username:");
let password = prompt("Enter Password:");
 
if (username === "admin" && password === "1234") {
  alert("Welcome, " + username + "!");
} else {
  alert("Invalid Username or Password");
}
  

//tASK 6 - TRAFFIC SIGNAL (switch statement)

console.log("\n===== TASK 6: TRAFFIC SIGNAL =====");
 
function trafficSignal(color) {
  switch (color) {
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
      console.log("Invalid signal");
  }
}
 
trafficSignal("Red");
trafficSignal("Yellow");
trafficSignal("Green");

//TASK 7 - ATM MACHINE (switch statement)

console.log("\n===== TASK 7: ATM MACHINE =====");
 
let atmBalance = 10000;
 
function atmMachine(choice, amount = 0) {
  switch (choice) {
    case 1:
      console.log("Your balance is ₹" + atmBalance);
      break;
    case 2:
      atmBalance += amount;
      console.log(`Deposited ₹${amount}. New balance: ₹${atmBalance}`);
      break;
    case 3:
      if (amount > atmBalance) {
        console.log("Insufficient balance!");
      } else {
        atmBalance -= amount;
        console.log(`Withdrew ₹${amount}. New balance: ₹${atmBalance}`);
      }
      break;
    case 4:
      console.log("Thank you for using the ATM. Goodbye!");
      break;
    default:
      console.log("Invalid choice");
  }
}
 
atmMachine(1);  
atmMachine(2, 5000); 
atmMachine(3, 2000);
atmMachine(4); 

//TASK 8 - CRICKET SCORE

console.log("\n===== TASK 8: CRICKET SCORE =====");
let score = [10, 25, 40, 60, 80, 100];

let highestScore = Math.max(...score);
console.log("1. Highest score:", highestScore);

let lowestScore = Math.min(...score);
console.log("2. Lowest score:", lowestScore);

let totalScore = score.reduce((sum, s) => sum + s, 0);
console.log("3. Total score:", totalScore);

let averageScore = totalScore / score.length;
console.log("4. Average score:", averageScore);
 

//TASK 9 - MOVIE TICKET BOOKING (BROWSER ONLY - prompt/confirm)

let age = Number(prompt("Enter your age:"));
 
if (age >= 18) {
  let wantsTicket = confirm("You are allowed! Book a movie ticket?");
  if (wantsTicket) {
    alert("Ticket booked successfully!");
  } else {
    alert("Booking cancelled.");
  }
} else {
  alert("Not Allowed. You must be 18 or older.");
}

//task 10- HOSPITAL APPOINTMENT

console.log("\n===== TASK 10: HOSPITAL APPOINTMENT =====");
 
function bookAppointment(token) {
  switch (token) {
    case 1:
      console.log("Appointment booked with Doctor A");
      break;
    case 2:
      console.log("Appointment booked with Doctor B");
      break;
    case 3:
      console.log("Appointment booked with Doctor C");
      break;
    default:
      console.log("Invalid token number");
  }
}
 
bookAppointment(1);
bookAppointment(2);
bookAppointment(3);
 

//task 11 - array method practice

console.log("\n===== TASK 11: ARRAY METHOD PRACTICE =====");
 
let fruits = ["Apple", "Orange", "Banana"];
console.log("Initial array:", fruits);
 

fruits.push("Mango");
console.log("After push('Mango'):", fruits);

fruits.shift();
console.log("After shift():", fruits);

fruits.shift();
console.log("After shift():", fruits);

fruits.unshift("Grapes");
console.log("After unshift('Grapes'):", fruits);

fruits.splice(1, 0, "Pineapple");
console.log("After splice(1, 0, 'Pineapple'):", fruits);

let slicedFruits = fruits.slice(0, 2);
console.log("After slice(0, 2):", slicedFruits);
console.log("Original array unchanged:", fruits);

//TASK 12 - HIGHER ORDER METHODS

console.log("\n===== TASK 12: HIGHER ORDER METHODS =====");
 
let hrEmployees = [
  { name: "A", salary: 20000 },
  { name: "B", salary: 35000 },
  { name: "C", salary: 50000 },
  { name: "D", salary: 70000 },
];
let increasedSalaries = hrEmployees.map((emp) => ({
  ...emp,
  salary: emp.salary + 5000,
}));
console.log("1. map() - Salaries increased by ₹5,000:", increasedSalaries);

let above30k = hrEmployees.filter((emp) => emp.salary > 30000);
console.log("2. filter() - Salary > ₹30,000:", above30k);

let salary50k = hrEmployees.find((emp) => emp.salary === 50000);
console.log("3. find() - Employee with salary ₹50,000:", salary50k);

let totalHrSalary = hrEmployees.reduce((sum, emp) => sum + emp.salary, 0);
console.log("4. reduce() - Total salary:", totalHrSalary);

let anyAbove60k = hrEmployees.some((emp) => emp.salary > 60000);
console.log("5. some() - Any employee earns > ₹60,000?", anyAbove60k);

let allAbove15k = hrEmployees.every((emp) => emp.salary > 15000);
console.log("6. every() - Every employee earns > ₹15,000?", allAbove15k);

//TASK 13 - STRING PRACTICE


console.log("\n===== TASK 13: STRING PRACTICE =====");
 
let company = " Stackly IT ";

console.log("1. Uppercase:", company.toUpperCase());

console.log("2. Lowercase:", company.toLowerCase());

console.log("3. Trimmed:", company.trim());

console.log("   All spaces removed:", company.replace(/\s+/g, ""));

console.log("4. Replaced:", company.replace("IT", "Software"));

console.log("5. Contains 'Stackly'?", company.includes("Stackly"));

console.log("6. Split by space:", company.trim().split(" "));

//TASK 14 - DIGITAL CLOCK (BROWSER ONLY - uses setInterval)



let seconds = 0;
let clockInterval = setInterval(() => {
  let now = new Date();
  console.log(now.toLocaleTimeString());
  seconds++;
  if (seconds >= 10) {
    clearInterval(clockInterval);
    console.log("Clock stopped after 10 seconds.");
  }
}, 1000);


// TASK 15 - FAKE STORE API

console.log("\n===== TASK 15: FAKE STORE API =====");
 
fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => {
     console.log("1. All product titles:");
    data.forEach((p) => console.log(p.title));
    console.log("\n2. All prices:");
    data.forEach((p) => console.log(p.price));
    console.log("\n3. Products costing more than 100:");
    data.forEach((p) => {
      if (p.price > 100) {
        console.log(`${p.title} - $${p.price}`);
      }
    });
    console.log("\n4. Total products:", data.length);

    let categories = [...new Set(data.map((p) => p.category))];
    console.log("\n5. Category names:", categories);
  })
  .catch((error) => console.log("Error fetching products:", error));

  //EMPLOYEE PAYROLL SYSTEM

  console.log("\n===== FINAL PROJECT: EMPLOYEE PAYROLL SYSTEM =====");
 
let payrollEmployees = [
  { id: 1, name: "sneha", salary: 30000 },
  { id: 2, name: "John", salary: 45000 },
  { id: 3, name: "Arun", salary: 60000 },
  { id: 4, name: "Kavya", salary: 25000 },
];

// 1. View Employees
function viewEmployees() {
  console.log("\n--- All Employees ---");
  payrollEmployees.forEach((emp) => {
    console.log(`ID: ${emp.id} | Name: ${emp.name} | Salary: ₹${emp.salary}`);
  });
}
 
// 2. Search Employee by ID
function searchEmployeeById(id) {
  let emp = payrollEmployees.find((e) => e.id === id);
  console.log(
    `\n--- Search Employee by ID ${id} ---`,
    emp ? emp : "Employee not found"
  );
  return emp;
}
 
// 3. Add Bonus (callback function used here)
function addBonus(id, bonusAmount, callback) {
  let emp = payrollEmployees.find((e) => e.id === id);
  if (emp) {
    emp.salary += bonusAmount;
    callback(emp); 
  } else {
    console.log(`\nEmployee with ID ${id} not found.`);
  }
}
 
// 4. Find Highest Salary
function findHighestSalary() {
  let highest = payrollEmployees.reduce((max, emp) =>
    emp.salary > max.salary ? emp : max
  );
  console.log("\n--- Highest Salary ---", highest);
  return highest;
}
 
// 5. Find Lowest Salary
function findLowestSalary() {
  let lowest = payrollEmployees.reduce((min, emp) =>
    emp.salary < min.salary ? emp : min
  );
  console.log("\n--- Lowest Salary ---", lowest);
  return lowest;
}
 
// 6. Calculate Total Salary
function calculateTotalSalary() {
  let total = payrollEmployees.reduce((sum, emp) => sum + emp.salary, 0);
  console.log("\n--- Total Salary ---", `₹${total}`);
  return total;
}
 
// 7. Filter Salary Above ₹40,000
function filterSalaryAbove40k() {
  let filtered = payrollEmployees.filter((emp) => emp.salary > 40000);
  console.log("\n--- Employees earning above ₹40,000 ---", filtered);
  return filtered;
}
 
// 8. Print Employee Report (template literals)
function printEmployeeReport() {
  console.log("\n--- Employee Report ---");
  payrollEmployees.forEach((emp) => {
    console.log(
      `Employee #${emp.id}: ${emp.name} earns ₹${emp.salary} per month.`
    );
  });
}
 
// 9. Display Current Date & Time
function displayCurrentDateTime() {
  let now = new Date();
  console.log(
    `\n--- Current Date & Time ---\n${now.toDateString()} | ${now.toLocaleTimeString()}`
  );
}
 
// 10. Fetch Employee Data from an API (Promise-based)
function fetchEmployeeDataFromAPI() {
  console.log("\n--- Fetching Employee Data from API ---");
  return fetch("https://fakestoreapi.com/users")
    .then((response) => response.json())
    .then((data) => {
      console.log("Fetched user data (sample):", data.slice(0, 3));
      return data;
    })
    .catch((error) => console.log("Error fetching data:", error));
}
 
// 11. Exit
function exitPayrollSystem() {
  console.log("\nExiting Employee Payroll System. Goodbye!");
}

function runPayrollMenu(option) {
  switch (option) {
    case 1:
      viewEmployees();
      break;
    case 2:
      searchEmployeeById(2);
      break;
    case 3:
      addBonus(1, 5000, (emp) =>
        console.log(`Bonus added! ${emp.name}'s new salary: ₹${emp.salary}`)
      );
      break;
    case 4:
      findHighestSalary();
      break;
    case 5:
      findLowestSalary();
      break;
    case 6:
      calculateTotalSalary();
      break;
    case 7:
      filterSalaryAbove40k();
      break;
    case 8:
      printEmployeeReport();
      break;
    case 9:
      displayCurrentDateTime();
      break;
    case 10:
      fetchEmployeeDataFromAPI();
      break;
    case 11:
      exitPayrollSystem();
      break;
    default:
      console.log("Invalid option");
  }
}
 for (let option = 1; option <= 11; option++) {
  runPayrollMenu(option);
}

