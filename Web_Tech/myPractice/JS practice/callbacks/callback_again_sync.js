//! CALLBACK AGAIN

//! without callbacks first
//! synchronous only

//~ in sync, call one function after another is same as calling after completion of another

function order() {
    console.log('order done');
}
function prepare() {
    console.log('preparing done');
}
function pay() {
    console.log('payment done');
}
order()
prepare()
pay()

//output- immediately called
// order done
// preparing done
// payment done


// ----------------------------------------
// ----------------------------------------
// ----------------------------------------


function order() {
    console.log('order done');
    prepare()
    pay()
}
function prepare() {
    console.log('preparing done');
}
function pay() {
    console.log('payment done');
}
order()

//output-
// order done
// preparing done
// payment done


// ----------------------------------------

function order() {
    console.log('order done');
    prepare()
}
function prepare() {
    console.log('preparing done');
    pay()
}
function pay() {
    console.log('payment done');
}
order()


//output-
// order done
// preparing done
// payment done

// ----------------------------------------

function order() {
    console.log('order done');
}
function prepare() {
    console.log('preparing done');
}
function pay() {
    console.log('payment done');
}
order(prepare(pay()))

//!output-
// payment done
// preparing done
// order done

// ----------------------------------------


//~ in sync, calling one func after completion of another func concept using callback concept

function order(callback) {
    console.log('order done');
}
function prepare(x) {
    console.log('preparing done');
}
function pay() {
    console.log('payment done');
}
order(prepare(pay()))
//!weird output-and call statements
// payment done
// preparing done
// order done

// ----------------------------------------

//~ nested callbacks - callback hell syntax - wrong missing calback()
function order() {
    console.log('order done');
}
function prepare() {
    console.log('preparing done');
}
function pay() {
    console.log('payment done');
}

order(() =>
    prepare(() =>
        pay()))

//output-
// order done




function order(x) {
    console.log('order done');
    x()
}
function prepare() {
    console.log('preparing done');
}
function pay() {
    console.log('payment done');
}

order(() =>
    prepare(() =>
        pay()))

//output-
// order done
// preparing done


// ----------------------------------------


//~ wiht calback - without {} in callabck hell 
function order(calback) {
    console.log('order done');
    calback()
}
function prepare(calback) {
    console.log('preparing done');
    calback()
}
function pay() {
    console.log('payment done');
}

order(() =>
    prepare(() =>
        pay()))

//output-
// order done
// preparing done
// payment done


// ----------------------------------------

//~ nested callbacks - callback hell syntax - using {} in callback hell
function order(calback) {
    console.log('order done');
    calback()
}
function prepare(calback) {
    console.log('preparing done');
    calback()
}
function pay() {
    console.log('payment done');
}

order(() => {
    prepare(() => {
        pay()
    })
})

//output-
// order done
// preparing done
// payment done

// ----------------------------------------

//~ callback hell - using function keyword
function order(calback){
    console.log('ordering done');
    calback()
    
}
function prepare(calback){
    console.log('preparing done');
    calback()
    
}
function pay(){
    console.log('payment done')
}

order( function (){
    prepare( function() {
        pay()
    })
})
//output-
// ordering done
// preparing done
// payment done