//! array with primitive values
//! array is non primitive data type so it is created in heap memory

// let a=[1,4.5,'somu']
// let copy=a

// console.log('Before pushing:');
// console.log(a);
// console.log(copy);

// a.push(100)

// console.log('After pushing:');
// console.log(a);
// console.log(copy);

//*output
// Before pushing:
// [ 1, 4.5, 'somu' ]
// [ 1, 4.5, 'somu' ]
// After pushing:
// [ 1, 4.5, 'somu', 100 ]
// [ 1, 4.5, 'somu', 100 ]



// ----------------------------------------

//! using spread  - it creates a shallow copy, it unpacks the array values and stores in a new array //in a new memory instead of copying the values, so any change sin the orignal array are not reflected ////in the copy


// let a=[1,4.5,'somu']
// console.log(...a) //1 4.5 somu
// let copy=[...a]

// console.log('Before pushing:');
// console.log(a);
// console.log(copy);

// a.push(100)

// console.log('After pushing:');
// console.log(a);
// console.log(copy);

//*output-
// 1 4.5 somu
// Before pushing:
// [ 1, 4.5, 'somu' ]
// [ 1, 4.5, 'somu' ]
// After pushing:
// [ 1, 4.5, 'somu', 100 ]
// [ 1, 4.5, 'somu' ]



let a=[1,4.5,'somu']
console.log(...a) //1 4.5 somu
for(let i=0; i,)

    try with nested values and non primitive vaues