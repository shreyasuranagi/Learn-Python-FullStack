//! traditional approach

// let data = fetch('https://fakestoreapi.com/products')
// console.log(data) //Promise { <pending> }



// data.then((result) => {
//     return result.json() //Promise { <pending> }
// })
//     .then((final) => {
//         console.log(final);
//     })
//     .catch((err) => {
//         console.log(err);

//     })
//outupt-
// [
//   {
//     id: 1,
//     title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
//     price: 109.95,
//     description: 'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
//     category: "men's clothing",
//     image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
//     rating: { rate: 3.9, count: 120 }
//   },
//   {
//     id: 2,
//     title: 'Mens Casual Premium Slim Fit T-Shirts ',
//     price: 22.3,
//     description: 'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.',
//     category: "men's clothing",
//     image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png',
//     rating: { rate: 4.1, count: 259 }
//   },



//! modern approach withotu try and catch - not recommended
//using async and await
let data = fetch('https://fakestoreapi.com/products')
console.log(data) //Promise { <pending> }

async function handledata(){

    let result = await data
    let final = await result.json()
    console.log(final);

}
handledata()
//output-
// Promise { <pending> } only otuput now



let data = fetch('https://fakestoreapi.com/products')
console.log(data) //Promise { <pending> }

async function handledata() {
    try {
        let result = await data
        let final = await result.json()
        console.log(final);
    }
    catch (err) {
        console.log(err);
        
    }

}
handledata()