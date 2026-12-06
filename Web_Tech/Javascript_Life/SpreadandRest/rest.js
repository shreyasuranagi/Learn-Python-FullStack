//! REST - combines the multiple values 



//! Rest with function
// function addition(...a){
//     console.log(a) //[ 10, 20, 30 ]
// }
// addition(10,20,30)


// function add(name,std,...marks){
//     console.log(name)
//     console.log(std)
//     console.log(marks)
//     total=marks.reduce((acc,curr)=>{
//         return acc+curr
//     })
//     console.log(total)
// }
// add('sia',12,100,99,98,100,95)


//! Rest with array during array destructuring
// let arr= [1,2,3,4]
// console.log(arr) // [ 1, 2, 3, 4 ]
// let [a,b,...others]=arr //
// console.log(a) //1
// console.log(b) //2
// console.log(others) //[3,4]

//!  REST with object
// let data={
//     product:'beauty',
//     price:100,
//     brand:'lakme',
//     rating:5,
//     comments:'its good'
// }
// console.log(data)
// let {product,price,brand,...opinion} = data
// console.log(opinion); //{ rating: 5, comments: 'its good' }
// let {product:p,price:pr,brand:br,...voices} = data
