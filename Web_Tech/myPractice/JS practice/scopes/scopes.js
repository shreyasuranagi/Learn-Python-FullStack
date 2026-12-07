// let x=10
// function print(){
//     let x=20
//     console.log(20)
// }
// print()
// console.log(x)

//20
//10

// ----------------------------------------


// console.log(data); 
// function print(){
//     var name='rani'
//     data='somu2'
//     console.log(data);
//     console.log(name);
// }
// var data='somu'
// console.log(data)
// print()
// console.log(name);

// undefined
// somu
// somu2
// rani
// ReferenceError: name is not defined


// ----------------------------------------

// console.log(data); 
// let name='rani2'
// function print(){
//     var name='rani'
//     data='somu2'
//     console.log(data);
//     console.log(name);
// }
// var data='somu'
// console.log(data)
// print()
// console.log(name)
// console.log(name);

// undefined
// somu
// somu2
// rani
// rani2

// ----------------------------------------


// console.log(data); 
// var name='rani2'
// function print(){
//     var name='rani'
//     data='somu2'
//     console.log(data);
//     console.log(name);
// }
// var data='somu'
// console.log(data)
// print()
// console.log(data);
// console.log(name)

// undefined
// somu
// somu2
// rani
// somu2
// rani2



// var a=10
// let b=20
// const c=30
// {
//     a=20
// }
// console.log(a);



// console.log(data); 
// var name='rani2'
// function print(){
//     var name='rani'
//     data='somu2'
//     console.log(data);
//     console.log(name);
// }
// let data='somu'
// console.log(data)
// print()
// console.log(data);
// console.log(name)


//! block scope
// var x=5
// let y=100
// {
//      x=10
//     let y=20
// }

// console.log(x)
// console.log(y) 

//10
//100


var math=99
let phy=99
const chem=99

function update(){
    var math=100 // we are declarign a new local variable
    let phy=100
    const chem=100
    return math+phy+chem
}
let r =update()
console.log(math) // why 99 and not 100
console.log(phy)
console.log(chem)

if (r!=300){
    console.log("inside if block");
    
    var fullmarks=false 
    let total=r
    console.log('no full marks');
    console.log('total:',total);
}
else{
    console.log("inside else block");
    let fullmarks=true 
    let total=r
    console.log('no full marks');
    console.log('total:',total);
}
console.log(fullmarks); 
//undefined EVEN tho else block had let - because the fullmarks in IF block was defined with var and hoisted so accessd it as var is global
// if both blocks and let - it woudl throw an error
console.log(total); //Reference error total is not defined

