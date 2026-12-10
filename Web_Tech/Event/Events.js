console.log('Hello events') 

//! 3 ways of handling events

//~ inline event handling - handling event in same html tag


// function handleClick(){
//     console.log('Offer till 11th of Dec 2026')
// }
// function handleDoubleClick(){
//     console.log('Offer over---!')
// }


//~ assign event property
// let btn=document.getElementById('btn')
// btn.onclick = function print(){
//     console.log('Button is clicked')
// }

// btn2.onclick = function print(){
//     console.log('Button 2 is clicked')
// }


//~ add event listener

// let btn=document.getElementById('btn')

// // btn.addEventListener(eventName, actiononevent_as_a_function)

// btn.addEventListener("mouseenter",function (){
//     console.log('mouse has entered')
// })


//or

// function handlemouse(){
//     console.log('mouseentered')
// }

// btn.addEventListener('mouseenter',handlemouse)

// ----------------------------------------
// ----------------------------------------
 

//! Object property - pointer Object

// let btn=document.getElementById('btn')

// btn.addEventListener('click',function(e){
//     console.log(e)
//     console.log('Button has been clicked')
//     console.log(e.target) //    <button id="btn">click button</button> 
//     console.log(e.target.innerText) //click button
// })


//*outout-
// PointerEvent {isTrusted: true, pointerId: 1, width: 1, height: 1, pressure: 0, …}
// isTrusted
// : 
// true
// altKey
// : 
// false
// altitudeAngle
// : 
// 1.5707963267948966
// azimuthAngle
// : 
// 0
// bubbles
// : 
// true
// button
// : 
// 0
// buttons
// : 
// 0

// ----------------------------------------


//! TO DO PENDING
// let btn=document.getElementById('btn')
// function addEventListener(e){
//     console.log(e)
//     console.log('mouseneterd now')
// }
// btn.addEventListener('mouseenter',handle_mouse)
