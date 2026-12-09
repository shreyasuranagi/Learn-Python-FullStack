let employee = `[
    {"id":1,"name":"Arun","salary":30000},
    {"id":2,"name":"Priya","salary":40000},
    {"id":3,"name":"Rahul","salary":25000}
]`;
// Convert JSON string into a JavaScript array.

// Calculate total salary.

// Find employees with salary greater than 30000.

// Increase everyone's salary by 5000 without modifying the original array.

// Convert the updated array back into JSON.

// ----------------------------------------

//~ Convert JSON string into a JavaScript array.
eoj= JSON.parse(employee)
console.log(eoj)
console.log(typeof eoj)
console.log(Array.isArray(eoj))

// console.log(employee_obj[1])
// console.log(Object.keys(employee_obj))

// let arr = [...Object.values(employee_obj)]
// console.log(arr);
// console.log(typeof arr)
// console.log(Array.isArray(employee_obj))
// console.log(arr[1])


// json_string=JSON.stringify(employee)
// console.log(json_string);
// console.log(typeof json_string)

// console.log(JSON.parse(json_string))
// console.log(typeof JSON.parse(json_string)); //also string so it is wrong

//~ Calculate total salary.

// console.log(eoj.reduce((acc,curr)=> { return acc + curr.salary},0)) //95000

//~ Find employees with salary greater than 30000.

console.log(eoj.filter(emp=>emp.salary>30000).map(item=>item.name))

//~ // Increase everyone's salary by 5000 without modifying the original array.

console.log(eoj.map(item=>item.salary+5000))
console.log(eoj)

//~ Convert the updated array back into JSON.

newarr = eoj.map(item=>item.salary+5000)
json_newarr = JSON.stringify(newarr)
console.log(json_newarr)
console.log(typeof json_newarr)