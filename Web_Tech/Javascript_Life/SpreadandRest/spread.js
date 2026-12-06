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



// let a=[1,4.5,'somu']
// console.log(...a) //1 4.5 somu

// for(let i=0; i<a.length; i++){
//     console.log(i)
// }

 // try with nested values and non primitive vaues

// let ar=[1,2,[12,13],4,5]
// let c=[...ar]
// console.log(ar)
// console.log(c)
// // [ 1, 2, [ 12, 13 ], 4, 5 ]
// // [ 1, 2, [ 12, 13 ], 4, 5 ]
// console.log()
// ar[2][1]=100
// ar[0]=300
// console.log(ar)
// console.log(c)
// [ 300, 2, [ 12, 100 ], 4, 5 ]
// [ 1, 2, [ 12, 100 ], 4, 5 ]


//! use case

//! 1. combine mulitple arrays

// let r1=['raja','rani']
// let r2=['roarer','rocket']

// let jog1=r1+r2 
// let jogfalls = [...r1,...r2]

// console.log(jog1) //raja,raniroarer,rocket
// console.log(r1.concat(r2)); //[ 'raja', 'rani', 'roarer', 'rocket' ]
// console.log(jogfalls);//[ 'raja', 'rani', 'roarer', 'rocket' ]

//! 2. update an array

// let s=[1,2,3,4]
// let updatedarr = [...s,10]
// console.log(s) //[ 1, 2, 3, 4 ]
// console.log(updatedarr) // [ 1, 2, 3, 4, 10 ]


//! 3. with min and max and arrays
// let d=[1,5,-0,3,10]
// console.log(Math.min(d)); //NaN
// console.log(Math.min(...d)); //-0
// console.log(Math.max(...d)); //10


//! Object
// let userinfo1={
//     name:'ramu',
//     age:20
// }
// console.log(userinfo1)
// console.log({...userinfo1})
//output-
// { name: 'ramu', age: 20 }
// { name: 'ramu', age: 20 }


//! copy the object

// let userinfo1={
//     name:'ramu',
//     age:20
// }
// let copy1=userinfo1
// let copy2={...userinfo1}

// console.log('Before:')
// console.log(userinfo1)
// console.log(copy1)
// console.log(copy2)

// userinfo1.name='bamu'
// console.log('After:');
// console.log(userinfo1);
// console.log(copy1);
// console.log(copy2);

/* 
Before:
{ name: 'ramu', age: 20 }
{ name: 'ramu', age: 20 }
{ name: 'ramu', age: 20 }
After:
{ name: 'bamu', age: 20 }
{ name: 'bamu', age: 20 }
{ name: 'ramu', age: 20 }
 */
//! spreading an object creates a new object and reference addres sinn emmory vs same address if assigned



//! combine the objects
//same proprety key gets updated with second objects 
//diff property keys get added
// let userinfo1={
//     name:'ramu',
//     age:20
// }
// let userinfo2={
//     name:'somu',
//     age:20,
//     flag:true
// }
// let userinfo3={
//     last_name:'bhama',
//     education:'bca'
// }
// console.log({...userinfo1,...userinfo2}) //{ name: 'somu', age: 20 }
// console.log({...userinfo1,...userinfo2}) //{ name: 'somu', age: 20, flag: true }
// console.log({...userinfo1,...userinfo3}) //{ name: 'ramu', age: 20, last_name: 'bhama', education: 'bca' }

//! updating the object
// let userinfo1={
//     name:'ramu',
//     age:20
// }
// console.log({...userinfo1,age:21,flag:true}) //{ name: 'ramu', age: 21, flag: true }


//! spread with function - inside of function call - when items count is known 

// a=[1,2,3,4,5,6]
// function add_marks(maths,phy,chem,bio,eng){
//     console.log(maths,phy,chem,bio,eng)
// }
// add_marks(...a) //15


// let a=[123,11,25]
// function orders_add(a,b){
//     console.log(a) //123
//     console.log(b) //11
// }
// orders_add(...a)


//! spread with strings - alternative to using split and looping

// s='abcd'
// console.log(...s)
// console.log([...s])
// function splitup(s){
//     for(let i of [...s]){
//         console.log(i)
//     }
// }
// splitup(s)
/*
a b c d
[ 'a', 'b', 'c', 'd' ]
a
b
c
d
*/


//! unpack from a function

// function print(a){
//     var x=10
//     console.log(a)
//     console.log(x)
// }
// // print(5)
// // console.log(print)
// console.log()

