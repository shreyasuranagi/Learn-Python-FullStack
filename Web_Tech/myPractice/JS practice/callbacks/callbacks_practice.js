//! Question 13 – Employee Salary Calculation

// javascript
// const employees = [
//     { name: "Arun", salary: 20000 },
//     { name: "Priya", salary: 30000 },
//     { name: "Rahul", salary: 40000 }
// ];
// Create a function processEmployees() that accepts:

// An employee array.

// A callback function.

// Perform the following:

// Pass a callback that prints employee names.

// Pass another callback that prints employee salaries.

// Pass another callback that calculates total salary.

// ----------------------------------------
// ----------------------------------------


const employees = [
    { name: "Arun", salary: 20000 },
    { name: "Priya", salary: 30000 },
    { name: "Rahul", salary: 40000 }
];

function processEmployees(emparr, callback){
    callback(emparr);
}

function printempname(emparr){
    console.log(emparr.map(item=>item.name))
}

function printempsal(emparr){
    // console.log(emparr.map(item=>item.salary).map(sal=>console.log(sal)))
   sal=emparr.map(item=>item.salary)
   console.log(sal)
}

function totalsal(emparr){
   console.log (emparr.reduce((acc,curr)=>{
         return acc+curr.salary
    },0))
}
processEmployees(employees,printempname)
processEmployees(employees,printempsal)
processEmployees(employees,totalsal)