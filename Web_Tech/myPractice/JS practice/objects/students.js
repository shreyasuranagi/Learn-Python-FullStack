//~ STUDENTS
/*
const students = [
    { name: "Amit", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Sneha", marks: 92 },
    { name: "Priya", marks: 28 },
    { name: "Kiran", marks: 65 }
]

//! 1. filter students who passed - marks greater than equal to 35
console.log('Passed students:', students.filter(student => student.marks >= 35))
//names only
console.log('Passed students:', students.filter(student => student.marks >= 35).map(student => student.name))

//! 2. find the student who scored the highest marks
let max = Math.max(...(students.map(student => student.marks)))
console.log('Student with highest marks:', students.filter(student => student.marks == max))
console.log('Student with highest marks:', students.filter(student => student.marks == max).map(student => student.name))

//better 
// console.log('Student with highest marks:',students.reduce((acc,curr)=> curr.marks>acc.marks?curr:acc)) // fgives only one tho 

//! 3. Calculate the average marks 
console.log('Average marks:', students.map(student => student.marks).reduce((acc, curr) => acc + curr) / students.length)


//! 4. Create a new array containing only student marks
console.log('Student marks array:', students.map(student => student.marks))


//! 5. Sort the students based on marks in descending order without mutating the original array
// console.log('Sorted students on marks:',students.map(student=>[student.name,student.marks]).toSorted((a,b)=>b[1]-a[1]))
console.log('Sorted students on marks:', students.toSorted((a, b) => b.marks - a.marks))
console.log('Original:', students)

*/


//testing some things-
// const students2 = {
//     0:{ name: "Amit", marks: 85 },
//     6:{ name: "Rahul", marks: 35 },
//     7:{ name: "Sneha", marks: 92 },
//     3:{ name: "Priya", marks: 28 },
//     4:{ name: "Kiran", marks: 65 }
// }
// console.log(Object.values(students2))
// console.log(Object.values(students2)[2])



// ----------------------------------------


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

