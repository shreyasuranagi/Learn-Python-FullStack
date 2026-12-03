//~simple
//below is simple object
// let user = {
//     name: 'somu',
//     age: 12
// }

// console.log(user)
// console.log(typeof user)
//otuput-
// { name: 'somu', age: 12 }
// object

// ----------------------------------------



//~below is simple json format of js object BUT IT IS STILL a JS Object
// let userjson = {
//     "name": 'somu',
//     "age": 12
// }
// console.log(userjson)
// console.log(typeof userjson)

// let jsondata = JSON.stringify(user)
// console.log(jsondata);
// console.log(typeof jsondata);
//output-
// {"name":"somu","age":12}
// string

// ----------------------------------------


// let jsondata = JSON.stringify(userjson)
// console.log(jsondata);
// console.log(typeof jsondata);
//output-
// {"name":"somu","age":12}
// string


// ----------------------------------------

// ----------------------------------------



//cmplex
// below is js object data
// let userdata = {
//     name: 'rani',
//     age: 32,
//     flag: false,
//     status: undefined,
//     subjects: ['html', 'css', 'python'],
//     address: {
//         city: 'bluru',
//         zip: 56009
//     },
//     reading: function () {
//         console.log('reading');

//     }
// }
// console.log(userdata) //
// console.log(typeof userdata);

// let jsonuserdata = JSON.stringify(userdata)
// console.log(jsonuserdata);
// console.log(typeof jsonuserdata);
//OUTPUT-
// {
//   name: 'rani',
//   age: 32,
//   flag: false,
//   status: undefined,
//   subjects: [ 'html', 'css', 'python' ],
//   address: { city: 'bluru', zip: 56009 },
//   reading: [Function: reading]
// }
// object
// {"name":"rani","age":32,"flag":false,"subjects":["html","css","python"],"address":{"city":"bluru","zip":56009}}
// string




// ----------------------------------------


//! convert json string to js object - JSON.parse()

// let data={
//     product:'milk',
//     price:54
// }

// let json_data = JSON.stringify(data)
// console.log(json_data);
// console.log(typeof json_data);
// console.log(json_data.produce); //undefined //! note as it is string


// let obj_data=JSON.parse(json_data)
// console.log(obj_data);
// console.log(typeof obj_data);
// console.log(obj_data.product); //milk 


//output-
// {"product":"milk","price":54}
// string
// { product: 'milk', price: 54 }
// object


//OR
// console.log(JSON.parse(JSON.stringify(data))); // { product: 'milk', price: 54 }

