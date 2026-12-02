
// ----------------------------------------

//~ without the {} in calback it still works
function order(calback) {
    setTimeout(() => {
        console.log('ordering done')
        calback()
    }, 2000)
}

function prepare(calback) {
    setTimeout(() => {
        console.log('preparing done')
        calback()
    }, 5000)
}

function pay() {
    setTimeout(() => {
        console.log('payment done');

    }, 2000)
}

order(() =>
    prepare(() =>
        pay()
    )
)

//output-
// ordering done after 2s
// preparing done afeter 5s
// payment done after 2s


// ----------------------------------------
//!PROMISES

// let p=new Promise((resolve,reject)=>{
//     console.log('i am inexecutor');

// })
// console.log((p)); //Promise { <pending> }


// ----------------------------------------


let p = new Promise((resolve, reject) => {
    console.log('i am inexecutor');
    resolve('sucess')
    reject('fail')
})
console.log(p); //Promise { 'sucess' }
// p.resolve('success')
console.log(p) //Promise { 'sucess' }


// ----------------------------------------


let p = new Promise((resolve, reject) => {
    console.log('i am inexecutor');
    reject('fail')
    resolve('success')
})
console.log(p);
console.log(p);
// i am inexecutor
// Promise { <rejected> 'fail' }
// Promise { <rejected> 'fail' }
// node:internal/process/promises:392
//       new UnhandledPromiseRejection(reason);


// ----------------------------------------


let result = 'fail'
let p = new Promise((resolve, reject) => {
    console.log('i am inexecutor');
    if (result == 'success') {
        resolve('success')
    }
    else {
        reject('fail')
    }
})
console.log(p);
console.log(p);
//output
// i am inexecutor
// Promise { <rejected> 'fail' }
// Promise { <rejected> 'fail' }
// node:internal/process/promises:392
//       new UnhandledPromiseRejection(reason);


// ----------------------------------------


//handling the promise

let p = new Promise((resolve, reject) => {
    // resolve('success')
    reject('fail')
})
p.then((data) => {
    console.log(p); //Promise { 'success' }
    console.log(data); success

}).catch((err) => {
    console.log(p); //Promise { <rejected> 'fail' }
    console.log(err); //fail

})


new Promise((resolve) => {
    resolve('yay')
}).then((data) => console.log(data)) //yay

// ----------------------------------------


function order() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done ordering');

        }, 2000)
    })
}

function prepare() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done preparing');

        }, 2000)
    })
}

function pay() {
    return new Promise((reject, resolve) => {
        setTimeout(() => {
            console.log('done paying');

        }, 2000)
    })
}

order()
    .then(() => prepare() //cant call prepare since order doesnt resolve()
        .then(() => pay()))


// ----------------------------------------


function order() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done ordering');
            resolve()
        }, 2000)
    })
}

function prepare() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done preparing');
            resolve()
        }, 2000)
    })
}

function pay() {
    return new Promise((reject, resolve) => { //positional arguments so it think resolve is hadlign the reject part
        setTimeout(() => {
            console.log('done paying');
            resolve() //so it raises error
        }, 2000)
    })
}

order()
    .then(() => prepare()
        .then(() => pay()))

//output-
// done ordering
// done preparing
// done paying
// node:internal/process/promises:392
//       new UnhandledPromiseRejection(reason);

// ----------------------------------------



function order() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done ordering');
            resolve()
        }, 2000)
    })
}

function prepare() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done preparing');
            resolve()
        }, 2000)
    })
}

function pay() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done paying');
            resolve()
        }, 2000)
    })
}

order()
    .then(() => prepare()
        .then(() => pay()))



// ----------------------------------------

//claling with {}

function order() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done ordering');
            resolve()
        }, 2000)
    })
}

function prepare() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done preparing');
            resolve()
        }, 2000)
    })
}

function pay() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('done paying');
            resolve()
        }, 2000)
    })
}

order()
    .then(() => {
        prepare()
            .then(() => {
                pay().then(() => { })
            })
    })
//output-
// done ordering
// done preparing
// done paying

// ----------------------------------------

//with data and err and then only


function order() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let orderstatus = 1
            console.log('done ordering');
            if (orderstatus) resolve('--order success--')
            else reject('--order fail--')
        }, 2000)
    })
}

function prepare() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let preparestatus = 0
            console.log('done preparing');
            if (preparestatus) resolve('--prepare status success');
            else reject('--prepare status fail--');

        }, 2000)
    })
}

function pay() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let paystatus = 1
            console.log('done paying');
            if (paystatus) resolve('--pay status success--')
            else reject('--pay status fail--')
        }, 2000)
    })
}

order()
    .then((data) => {
        console.log(data);
        prepare()
            .then((data) => {
                console.log(data);
                pay()
                    .then((data) => {
                        console.log(data);
                        console.log('enjoy');

                    })
            })
    })

//otuput-
// done ordering
// --order success--
// done preparing
// node:internal/process/promises:392
//       new UnhandledPromiseRejection(reason);




// ----------------------------------------

// with then and catch and data and err - wrong way of calling then and catch iwthout retrun

function order() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let orderstatus = 1
            console.log('done ordering');
            if (orderstatus) resolve('--order success--')
            else reject('--order fail--')
        }, 2000)
    })
}

function prepare() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let preparestatus = 0
            console.log('done preparing');
            if (preparestatus) { resolve('--prepare status success'); }
            else { reject('--prepare status fail--'); }

        }, 2000)
    })
}

function pay() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let paystatus = 1
            console.log('done paying');
            if (paystatus) resolve('--pay status success--')
            else reject('--pay status fail--')
        }, 2000)
    })
}

order()
    .then((data) => {
        console.log(data);
        return prepare
    })

    //without return -> we must wrtie a catch to each then, also inner

//     What "No true chaining" means here
// The outer .then() does NOT wait for prepare():
// The callback inside order().then(...) finishes as soon as it starts prepare()—it does not wait 2 seconds for prepare() to finish. So the outer .then() runs right away instead of waiting for prepare() to complete.

// The outer .then() does NOT get prepare()'s result:
// Because there is no return prepare(), outsideData in the next .then() is undefined, not '--prepare status success'.
// order()
//     .then((data) => {
//         console.log(data);
//         prepare()
//             .then((data) => {
//                 console.log(data);
//                 pay()
//                     .then((data) => {
//                         console.log(data);
//                         console.log('enjoy');
//                     })
//                     .catch((err) => {
//                         console.log(err);


//                     })
//                     .catch((err) => {
//                         console.log(err);

//                     })
//                     .catch((err) => {
//                         console.log(err);

//                     })
//             })
//     })
//     .catch((err)=>{
//         console.log(err);

//     })


// ----------------------------------------


//! with return- final
function order() {
    return new Promise((resolve, reject) => {
        let orderstatus = 1
        if (orderstatus) {
            console.log('done ordering');
            resolve('--order status: success--')
        }
        else {
            reject('--order status: fail--') //why not use log why resolve? why shoudl other functions know
        }

    })
}

function prepare(){
    return new Promise((resolve,reject)=>{
        let preparestatus=0
        if (preparestatus){
            console.log('done preparing');
            resolve('--prepare status: success--')
        }
        else{
            reject('--prepare status: fail')
        }
    })
}


order()
.then( (data)=>{
    console.log(data);
    prepare()
})

// ----------------------------------------

//! using return - FINAL

function order() {
    return new Promise((resolve, reject) => {
        setTimeout( ()=>{ 
        let orderstatus = 1
        if (orderstatus) {
            console.log('done ordering');
            resolve('--order status: success--')
        }
        else {
            reject('--order status: fail--') //why not use log why resolve? why shoudl other functions know
        }
},2000)
    })
}

function prepare(){
    return new Promise((resolve,reject)=>{
        setTimeout( ()=>{ 
        let preparestatus=0
        if (preparestatus){
            console.log('done preparing');
            resolve('--prepare status: success--')
        }
        else{
            reject('--prepare status: fail')
        }
        },2000)
    })
}

function pay(){
    return new Promise((resolve,reject)=>{
        setTimeout( ()=>{ 
        let paystatus=1
        if (paystatus){
            console.log('dont payment');
            resolve('--pay status: success--')
        }
        else{
            reject('--pay status: fail--')
        }
        },2000)
    })
}

order()
.then( (data)=>{
    console.log(data);
    
    return prepare()
})
.then( (data)=>{
    console.log(data);
    return pay()
})  
.then( (data) =>{
    console.log(data);
    console.log('enojy your food');
    
})
.catch((err)=>{
    console.log(err);
    
})

//otuput-
// done ordering
// --order status: success--
// --prepare status: fail


// ----------------------------------------

// using no cobination of callback and PRomise-

// 1. Is That Hybrid Callback + Promise Syntax Ever Used Anywhere?
// Passing a callback into a function that returns a Promise does show up occasionally in real code, though not for chaining sequential steps like order → prepare → pay:

// Progress / streaming hooks: Some libraries accept an onProgress(percent) callback alongside a returned Promise that resolves when the whole job finishes.

// Wrapping old APIs: Developers sometimes wrap a callback-based function inside new Promise(...) so callers can use .then() or await. 

function order(callback) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let orderstatus = 1;
            console.log('done ordering');
            if (callback) callback();
            if (orderstatus) resolve('--order success--');
            else reject('--order fail--');
        }, 2000);
    });
}

order(() => console.log('running next step'))
    .then((data) => console.log(data))
    .catch((err) => console.log(err));

    // ----------------------------------------
    

// async and await



