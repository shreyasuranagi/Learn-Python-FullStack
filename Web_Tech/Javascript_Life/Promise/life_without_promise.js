//!cafe


function orderfood(callback) {
    setTimeout(() => {
        console.log('your fav food is ordered!!');
        callback()
    }, 2000)
    
}


function preparefood(callback) {
    setTimeout(() => {
        console.log('done preparing food');
        callback()
    }, 2000) // doesnt work in order if given 5000
    
}


function payment(calback) {
    setTimeout(() => {
        console.log('payment is dont');
        calback()
    }, 2000);
    
}


function takeaway(callback) {
    setTimeout(() => {
        console.log('ready for takeaway!');
        callback()
    }, 2000)

}


// orderfood(() => {
//     preparefood(() => {
//         payment(() => {
//             takeaway(() => {
//                 console.log('Enjoy your food!');
//             });
//         });
//     });
// });





//
// your fav food is ordered!!
// done preparing food
// ready for takeaway!
// Enjoy your food!




// your fav food is ordered!!
// done preparing food
// payment is dont
// ready for takeaway!
// Enjoy your food!




//! wrong way of calling nested callbacks-
// orderfood(preparefood(payment(
//     takeaway(
//     ()=>{console.log('enjoy')}
// ))))
// here JS calles the innermost to outermost functions as we are passing arguments no callbacks. eahc one executes from takeway
// but each one returns udnefined and funally undefined is called by the orderfood whihc gives error-TypeError: calback is not a
// function

// ready for takeaway!
// enjoy
// payment is dont
// TypeError: calback is not a function