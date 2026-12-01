//modern approach
// let data = fetch('https://fakestoreapi.com/products')
// async function Handlingfetch(){
//     try{
//         let result=await data 
//         let final=await result.json()
//         console.log(final);  
//      }

//     catch(err){
//         console.log(err);

//      }
// }
// Handlingfetch()


// traditional approach
let data = fetch('https://fakestoreapi.com/products')
    .then((result) => {
    return result.json()//it converts data into json format=>which is in readable format
})
    .then((fakeData) => {//initialy .json will be in pending format
        console.log(fakeData);//it gives data in readable format

    })
    .catch((err) => {
        console.log(err);

    })
