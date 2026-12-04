//add to cart
//calculate total prie
//apply discount using callback
//display final amount

//~ simple implementation
// let cart = [
//     { name: 'milk', price: 54 },
//     { name: 'tomatoes', price: 32 }
// ]

// function addcart(product) {
//     cart.unshift(product)
//     // console.log(cart)
// }

// function displaycart(){
//     console.log(cart)
// }
// function totalprice(discount) {
//     let total=0
//     for(let i=0; i<cart.length; i++){
//         total+=cart[i].price
//     }
//     console.log('Total price in cart:',total)
//     console.log('Total after discount:',total-discount(total))

// }

// function discount(t){
//     if (t>=200)
//      return t*0.10;
//     else return t*0.05
// }

// let p = { name: 'bread', price: 25 }
// displaycart()
// addcart(p)
// displaycart()
// totalprice(discount)


// ----------------------------------------


//~ method 2-wiht calbacks

// let cart = [
//     { name: 'milk', price: 54 },
//     { name: 'tomatoes', price: 32 }
// ]

// function addcart(product,calback1,calback2) {
//     cart.unshift(product)
//     calback1()
//     calback2(discount)
// }

// function displaycart(){
//     console.log(cart)
// }
// function totalprice(discount) {
//     let total=0
//     for(let i=0; i<cart.length; i++){
//         total+=cart[i].price
//     }
//     console.log('Total price in cart:',total)
//     console.log('Total after discount:',total-discount(total))
// }

// function discount(t){
//     if (t>=200)
//      return t*0.10;
//     else return t*0.05
// }

// displaycart()
// let p = { name: 'bread', price: 25 }
// addcart(p,displaycart,totalprice)


// ----------------------------------------


//~ method 3-

// let cart = [
//     { name: 'milk', price: 54 },
//     { name: 'tomatoes', price: 32 }
// ]

// function addcart(product, calback) {
//     cart.unshift(product)
//     calback()
// }
// function displaycart() {
//     console.log(cart)

// }
// function totalprice(d) {
//     let total = 0
//     for (let i = 0; i < cart.length; i++) {
//         total += cart[i].price
//     }
//     console.log('Total price in cart:', total)
//     console.log('Total after discount:', total - d(total))
    
// }

// function discount(t) {
//     if (t >= 200)
//         return t * 0.10;
//     else return t * 0.05
// }

// displaycart()
// let p = { name: 'bread', price: 25 }
// addcart(p, () => {
//     displaycart();
//     totalprice(discount)
// })


//~ method 4 - nested callback hell


// let cart = [
//     { name: 'milk', price: 54 },
//     { name: 'tomatoes', price: 32 }
// ]

// function addcart(product, calback) {
//     cart.unshift(product)
//     calback()
// }
// function displaycart(c=()=>{}) { //fix error: c is not a function
//     console.log(cart)
//     c()
// }
// function totalprice(d) {
//     let total = 0
//     for (let i = 0; i < cart.length; i++) {
//         total += cart[i].price
//     }
//     console.log('Total price in cart:', total)
//     console.log('Total after discount:', total - d(total))
    
// }

// function discount(t) {
//     if (t >= 200)
//         return t * 0.10;
//     else return t * 0.05
// }

// displaycart()
// let p = { name: 'bread', price: 25 }
// addcart(p, () => {
//     displaycart( ()=>{
//         totalprice(discount)
//     })
// })


//todo: then and catch 

//todo: async and await