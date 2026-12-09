
Log in
Sign up for free
At Qspiders we have a mock on Javascirpt theyll give small program s toe xecute base don arays,s trings (with and without methods), objects, promises, calllbacks, timing functions, fetch, json, etc s help me code and rpepare for that pls b y ehling me ptracitce , give me for now 3 of each that s enough

Absolutely! Let's prepare you for your QSpiders JavaScript Mock Test. 💪

We'll practise the kind of small programs they usually ask you to execute, predict the output of, or write from scratch.

I'll give you 3 programs from each topic, starting with basic and gradually increasing the difficulty.

For every program:

First, try to write the code yourself.

Predict the output.

Run it in your browser console or VS Code.

Understand the logic rather than memorising the code.

JavaScript Mock Practice – Set 1
Beginner
to
intermediate
 
27
practice
questions

1. Arrays (3 programs)
Q1. Find the sum of all elements in an array without using array methods.

Input:


javascript
let arr = [10, 20, 30, 40, 50];
Expected output:


text
150
Q2. Find the largest element in an array using a loop.

Input:


javascript
let arr = [12, 45, 7, 89, 23];
Expected output:


text
89
Q3. Remove duplicate elements using array methods.

Input:


javascript
let arr = [1, 2, 3, 2, 4, 1, 5];
Expected output:


text
[1, 2, 3, 4, 5]
Hint: Try Set or filter().

2. Strings (3 programs)
Q4. Reverse a string without using built-in methods.

Input:


javascript
let str = "javascript";
Expected output:


text
tpircsavaj
Q5. Count the number of vowels in a string.

Input:


javascript
let str = "hello javascript";
Expected output:


text
5
Q6. Check whether a string is a palindrome using string methods.

Input:


javascript
let str = "madam";
Expected output:


text
Palindrome
Hint: split(), reverse(), join().

3. Objects (3 programs)
Q7. Create an object and print all its keys and values.


javascript
let student = {
    name: "Rahul",
    age: 22,
    course: "JavaScript"
};
Expected output:


text
name Rahul
age 22
course JavaScript
Q8. Find the total marks of a student.


javascript
let student = {
    name: "Rahul",
    maths: 80,
    science: 90,
    english: 85
};
Expected output:


text
255
Q9. Add a new property and update an existing property.


javascript
let employee = {
    name: "John",
    salary: 25000
};
Perform:

Update salary to 35000.

Add a property called city with value "Bangalore".

Expected output:


javascript
{
    name: "John",
    salary: 35000,
    city: "Bangalore"
}
4. Promises (3 programs)
Q10. Create a promise that resolves successfully.

Expected output:


text
Promise resolved successfully
Q11. Create a promise that rejects and handle the error.

Expected output:


text
Something went wrong
Q12. Use .then() and .catch() to handle a promise.

Expected output:


text
Data received: JavaScript
Hint:

new Promise()

resolve()

reject()

.then()

.catch()

5. Callbacks (3 programs)
Q13. Create a function that accepts another function as an argument.

Expected output:


text
Hello JavaScript
Q14. Perform addition using a callback function.

Input:


javascript
let a = 10;
let b = 20;
Expected output:


text
30
Q15. Execute three functions using callbacks.

Expected output:


text
First
Second
Third
Hint: Pass functions as arguments and invoke them inside another function.

6. Timing functions (3 programs)
Q16. Print "Hello" after 2 seconds using setTimeout().

Q17. Print numbers from 1 to 5 with a delay of 1 second using setInterval().

Q18. Stop an interval after 5 executions using clearInterval().

Hint:

setTimeout()

setInterval()

clearInterval()

7. Fetch API (3 programs)
Q19. Fetch user data from an API and print the response.

API:


javascript
https://jsonplaceholder.typicode.com/users
Expected: Print the array of users.

Q20. Fetch users and print only their names.

Expected output (examples):


text
Leanne Graham
Ervin Howell
Clementine Bauch
Q21. Fetch a particular user's details using their ID.

API:


javascript
https://jsonplaceholder.typicode.com/users/1
Expected: Print the user's name, email and city.

Hint:


javascript
fetch(url)
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));
8. JSON (3 programs)
Q22. Convert a JavaScript object into a JSON string.


javascript
let student = {
    name: "John",
    age: 22
};
Expected output:


json
{"name":"John","age":22}
Q23. Convert a JSON string into a JavaScript object.


javascript
let data = '{"name":"Rahul","age":23}';
Expected output:


javascript
{ name: "Rahul", age: 23 }
Q24. Access a nested property from JSON data.


javascript
let data = `{
    "student": {
        "name": "Arun",
        "marks": {
            "maths": 90
        }
    }
}`;
Expected output:


text
Arun
90
Hint:

JSON.stringify()

JSON.parse()

9. Mixed JavaScript output questions (3 programs)
These are especially important because interviewers often ask you to predict the output.

Q25. What is the output?


javascript
console.log(a);
var a = 10;

console.log(b);
let b = 20;
Will both statements execute successfully?

Q26. What is the output?


javascript
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
Q27. What is the output?


javascript
let arr = [10, 20, 30];

let result = arr.map(num => num * 2)
                .filter(num => num > 30);

console.log(result);
How we'll practise for your mock
Don't try to solve all 27 at once. Let's do this like an actual QSpiders mock.

Your first practice round
Choose a topic


Arrays

Strings

Objects

Promises

Callbacks

Timing functions

Fetch API

JSON

Mixed output questions
How would you like to practise?


I'll write the complete code

I'll predict the output

Find and fix the error
Your answer (optional)

Write your code or predicted output here...

My suggestion: Start with Arrays, Strings and Objects. Then move to Promises, Callbacks and Timing Functions. Finally, practise Fetch, JSON and mixed output questions.

I'll check your code like a mock interviewer, explain mistakes, show the correct code and give you the next question. Let's get you mock-ready! 🚀


Log in for more personalized help with work, projects, and career goals.


Log in

Sign up for free
some of these are eay - tsiis how they aske dlast time for us-
for objects
//~ CART
/*
const cart = [
    { id: 1, name: 'Laptop', price: 50000, quantity: 1 },
    { id: 2, name: 'Mouse', price: 500, quantity: 2 },
    { id: 3, name: 'Keyboard', price: 1500, quantity: 1 }
];

//! 1. Calculate the total cart value
console.log('Total cart value:', cart.reduce((acc, curr) => { 
    return acc + curr.price * curr.quantity
},0))

//! 2. Find products whose price is greater than 1000
console.log('Products greater than 1000:\n', cart.filter(item=>item.price>1000))

//! 3. Create a new array containing only product names
console.log('Array of product name:',cart.map(item=>item.name))

//! 4. Find the product with id 2
// console.log('Product with id 2: ',cart.filter(item=>item.id==2))
// console.log('Product with id 2:',car.find(item=>item.id===2)

//! 5. Increase the quantity of product ID 1 without directly modifying the original array
// let copy=[...cart]
// for(let i=0; i<copy.length; i++){
//     copy[i].quantity += 1
// }
// console.log(copy)
// console.log(cart)
//--won't work because nested items are object and their memory will be shared

//*works
// let copy=[]
// for(let i=0; i<cart.length; i++){
//     copy.push({...cart[i], quantity: cart[i].quantity+1 })
// }
// console.log(copy)
// console.log(cart)


console.log('Increased quantity:',cart.map( (item)=>{
    return item.id==1?{...item, quantity: item.quantity+1}:item //needs return otherwise , {...item} throws error
}))
console.log('Original cart:',cart)

*/

Ohhh, now I understand the level of your QSpiders mock! 😄

They're not asking basic programs like reversing an array or finding the largest number. They're giving you a real-world dataset and asking you to perform multiple operations using JavaScript methods, especially:

map(), filter(), reduce(), find()

Spread operator and destructuring

Shallow copy vs deep copy

Conditional updates using ternary operators

Returning modified objects without changing the original array

Chaining multiple array methods

We should practise at exactly this level, with 3 questions per topic, and multiple sub-questions in each program.

JavaScript Mock Practice – Set 1
QSpiders
mock
level
 
Scenario-based
coding

1. Objects and arrays of objects
Question 1 – Shopping Cart

javascript
const cart = [
    { id: 1, name: 'Mobile', price: 20000, quantity: 2, category: 'Electronics' },
    { id: 2, name: 'Charger', price: 800, quantity: 3, category: 'Accessories' },
    { id: 3, name: 'Laptop', price: 55000, quantity: 1, category: 'Electronics' },
    { id: 4, name: 'Headphones', price: 2500, quantity: 2, category: 'Accessories' }
];
Perform the following:

Calculate the total price of all products using reduce().

Find products whose total price (price * quantity) is greater than 5000.

Return an array containing only product names and categories.

Find the product with ID 3 using find().

Increase the quantity of all Electronics products by 1 without modifying the original array.

Calculate the total quantity of products in the cart.

Question 2 – Student Management

javascript
const students = [
    { id: 101, name: 'Arun', marks: 85, department: 'CSE', active: true },
    { id: 102, name: 'Priya', marks: 45, department: 'ECE', active: true },
    { id: 103, name: 'Rahul', marks: 92, department: 'CSE', active: false },
    { id: 104, name: 'Sneha', marks: 67, department: 'ECE', active: true },
    { id: 105, name: 'Kiran', marks: 38, department: 'CSE', active: true }
];
Perform the following:

Find students who scored more than 60.

Calculate the average marks using reduce().

Return only the names of active students.

Find the student with ID 103.

Create a new array where students scoring below 50 have their status changed to passed: false, and everyone else gets passed: true. Do not modify the original array.

Find the highest-scoring student.

Question 3 – Employee Management

javascript
const employees = [
    { id: 1, name: 'John', salary: 30000, department: 'IT', experience: 2 },
    { id: 2, name: 'Sara', salary: 50000, department: 'HR', experience: 5 },
    { id: 3, name: 'David', salary: 45000, department: 'IT', experience: 4 },
    { id: 4, name: 'Anu', salary: 60000, department: 'Finance', experience: 6 },
    { id: 5, name: 'Sam', salary: 25000, department: 'IT', experience: 1 }
];
Perform the following:

Calculate the total salary expenditure.

Find all employees belonging to the IT department.

Increase the salary of employees with more than 3 years of experience by 10%.

Return employee names in uppercase.

Find the employee receiving the highest salary.

Create a new array containing only id, name and salary using object destructuring.

2. Arrays (without objects)
Question 4 – Sales Analysis

javascript
const sales = [1200, 4500, 800, 3200, 1500, 6000, 900, 2500];
Find all sales greater than 2000.

Calculate the total sales amount.

Create a new array where every sale is increased by 10%.

Find the first sale greater than 3000.

Sort the sales in descending order without modifying the original array.

Find the second-highest sale.

Question 5 – Student Marks

javascript
const marks = [45, 78, 90, 32, 67, 89, 55, 90, 45, 100];
Remove duplicate marks.

Find students who passed (marks greater than or equal to 50).

Calculate the average marks.

Find the highest and lowest marks.

Create a new array containing only marks between 60 and 90.

Count how many students failed.

Question 6 – Array Transformation

javascript
const numbers = [2, 5, 8, 3, 10, 15, 4, 7];
Create a new array containing squares of all numbers.

Find all even numbers and calculate their sum.

Multiply odd numbers by 3 and leave even numbers unchanged.

Find the first number divisible by both 2 and 5.

Check whether every number is positive using every().

Check whether at least one number is greater than 10 using some().

3. Strings (with and without methods)
Question 7 – Word Analysis

javascript
let str = "JavaScript is a powerful programming language";
Count the total number of characters excluding spaces.

Count the number of words.

Find the longest word.

Convert the first letter of every word to uppercase.

Reverse every individual word without reversing the word order.

Count how many times the letter a appears (case-insensitive).

Question 8 – Character Frequency

javascript
let str = "javascriptprogramming";
Count the occurrence of each character.

Find the character that appears most frequently.

Find all characters that occur only once.

Remove duplicate characters without using Set.

Find the first non-repeating character.

Expected frequency format:


javascript
{
    j: 1,
    a: 2,
    v: 1,
    s: 1
}
Question 9 – String Manipulation

javascript
let str = "  hello javascript world  ";
Remove leading and trailing spaces.

Capitalize the first letter of every word.

Replace javascript with Java.

Reverse the complete string.

Check whether the string contains the word world.

Find the number of vowels and consonants.

4. Promises (3 programs)
Question 10 – Product Delivery
Create a promise that simulates product delivery.

Requirements:

Create a promise.

If the product is available, resolve with "Product delivered".

If unavailable, reject with "Product unavailable".

Handle both using .then() and .catch().

Add .finally() to print "Delivery process completed".

Question 11 – Promise Chaining
Create a promise chain for the following operations:

Get a user ID (return 101).

Use that ID to get the username ("Rahul").

Use the username to get the course ("JavaScript").

Print the final result.

Expected output:


text
User ID: 101
Username: Rahul
Course: JavaScript
Use multiple .then() methods.

Question 12 – Promise.all()

javascript
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);
const p3 = Promise.resolve(30);
Use Promise.all() to get all results.

Calculate their sum.

Create another promise that rejects and observe what happens to Promise.all().

Repeat using Promise.allSettled() and observe the difference.

5. Callbacks (3 programs)
Question 13 – Employee Salary Calculation

javascript
const employees = [
    { name: "Arun", salary: 20000 },
    { name: "Priya", salary: 30000 },
    { name: "Rahul", salary: 40000 }
];
Create a function processEmployees() that accepts:

An employee array.

A callback function.

Perform the following:

Pass a callback that prints employee names.

Pass another callback that prints employee salaries.

Pass another callback that calculates total salary.

Question 14 – Calculator Using Callbacks
Create a function:


javascript
function calculator(a, b, callback) {
    // Your logic
}
Perform:

Addition.

Subtraction.

Multiplication.

Division.

Pass the operation as a callback instead of writing all operations inside the calculator.

Question 15 – Student Result Processing
Create a function that accepts marks and a callback.


javascript
let marks = [45, 78, 90, 32, 65];
Pass a callback to check whether each student passed.

Pass a callback to calculate grades.

Pass a callback to print the final result.

6. Timing Functions (3 programs)
Question 16 – Countdown Timer
Use setInterval() to print:


text
5
4
3
2
1
Time's up!
Stop the interval after reaching zero.

Question 17 – Delayed Execution
Print the following output using setTimeout():


text
Start
After 2 seconds
After 4 seconds
After 6 seconds
Each message should appear after the specified delay.

Question 18 – Interval and Timeout Together
Print "Hello" every second using setInterval().

After 5 seconds, stop the interval using clearInterval().

Print "Execution stopped" after stopping.

7. Fetch API (3 programs)
Use https://jsonplaceholder.typicode.com/ for these questions.

Question 19 – Users and Filtering
Fetch:


text
/users
Perform:

Print all user names.

Print users whose ID is greater than 5.

Print only the names and emails using map().

Find the user whose username is Bret.

Count the total number of users.

Question 20 – Posts Analysis
Fetch:


text
/posts
Perform:

Find all posts belonging to user ID 1.

Print only the titles.

Find the post with ID 10.

Count the total number of posts.

Find posts whose title contains the word qui (case-insensitive).

Question 21 – Multiple API Calls
Fetch:


text
/users
/posts
Perform:

Fetch both APIs using Promise.all().

Print the total number of users.

Print the total number of posts.

Find all posts belonging to user ID 1.

Print the username and the number of posts belonging to that user.

8. JSON (3 programs)
Question 22 – Employee JSON

javascript
let employee = `[
    {"id":1,"name":"Arun","salary":30000},
    {"id":2,"name":"Priya","salary":40000},
    {"id":3,"name":"Rahul","salary":25000}
]`;
Convert JSON string into a JavaScript array.

Calculate total salary.

Find employees with salary greater than 30000.

Increase everyone's salary by 5000 without modifying the original array.

Convert the updated array back into JSON.

Question 23 – Nested JSON

javascript
let data = `{
    "company": "QSpiders",
    "employees": [
        {
            "name": "Arun",
            "skills": ["JavaScript", "HTML", "CSS"]
        },
        {
            "name": "Priya",
            "skills": ["Java", "SQL", "JavaScript"]
        }
    ]
}`;
Print the company name.

Print all employee names.

Print Arun's second skill.

Find employees who know JavaScript.

Count the total number of skills across all employees.

Question 24 – JSON Modification

javascript
let data = `{
    "product": "Laptop",
    "price": 50000,
    "quantity": 2,
    "available": true
}`;
Parse the JSON.

Calculate total price.

Update the quantity to 3.

Add a new property called discount with value 10.

Convert the modified object back to JSON.

9. Mixed Output-Based Questions
These test whether you understand JavaScript execution, not just methods.

Question 25 – Array and Objects

javascript
let arr = [
    { id: 1, value: 10 },
    { id: 2, value: 20 },
    { id: 3, value: 30 }
];

let result = arr.map(item => {
    item.value += 5;
    return item;
});

console.log(result);
console.log(arr);
Predict both outputs. Why are they the same?

Question 26 – Promises and Timing

javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

Promise.resolve().then(() => {
    console.log("D");
});

console.log("E");
Predict the exact output and explain the execution order.

Question 27 – Array Method Chaining

javascript
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let result = numbers
    .filter(n => n % 2 === 0)
    .map(n => n * n)
    .reduce((acc, curr) => acc + curr, 0);

console.log(result);
Predict the output and explain what each method returns.

How I recommend we prepare
Don't just solve these by looking at solutions. In your mock, you need to be able to write them from scratch.

Here's the order I'd suggest:

Priority

Topic

Importance

1

Arrays and array methods

Very high

2

Objects and spread operator

Very high

3

Strings

High

4

Promises and callbacks

Very high

5

Fetch and JSON

High

6

Timing functions

High

7

Output prediction

Very high

Let's start an actual mock!
Recommended first question
Question 1 – Shopping Cart

Solve all 6 operations from the shopping cart question above.

Rules:

Don't use forEach() when map(), filter(), reduce() or find() is more appropriate.

Don't modify the original array.

Use arrow functions wherever appropriate.

Write clean code and print meaningful outputs.

Send me your code. I'll evaluate it like a QSpiders interviewer, point out mistakes, explain better approaches and give you a slightly harder follow-up.

One important thing: Pay special attention to shallow copy versus deep copy, because your last mock's quantity-update question is exactly the kind of thing that tests whether you understand object references rather than just knowing array methods.


ChatGPT is AI and can make mistakes.



Get responses tailored to you
Log in to get answers based on saved chats, plus create images and upload files.

Chat with ChatGPT
Ask ChatGPT

