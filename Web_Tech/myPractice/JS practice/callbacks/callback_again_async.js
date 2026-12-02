function order() {
    setTimeout(() => {
        console.log('order done')
    }, 2000)
}
order()

//output-
//order done - after 2s

// ----------------------------------------

function order() {
    setTimeout(() => {
        console.log('ordering done')
    }, 2000)
}

function prepare() {
    setTimeout(() => {
        console.log('preparing done')
    }, 5000)
}

function pay() {
    setTimeout(() => {
        console.log('payment done');

    }, 2000)
}

order()
prepare()
pay()

//!output- wrong order
// ordering done - after 2s
// payment done - after 2s(same time as order)
// preparing done - after 3 more sec i.e., after 5s

// ----------------------------------------

function order() {
    setTimeout(() => {
        console.log('ordering done')
    }, 2000)
}

function prepare() {
    setTimeout(() => {
        console.log('preparing done')
    }, 2000)
}

function pay() {
    setTimeout(() => {
        console.log('payment done');

    }, 2000)
}

order()
prepare()
pay()

//output- all at once
// ordering done
// preparing done
// payment done

// ----------------------------------------


//~ creating callback from it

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

order(() => {
    prepare(() => {
        pay()
    })
})
//output-
// ordering done - after 2s
// preparing done =- after 5s
// payment done - after 2s


//~ what if - wron way
function order(calback) {
    setTimeout(() => {
        console.log('ordering done')
        // calback()
    }, 2000)
    calback()
}

function prepare(calback) {
    setTimeout(() => {
        console.log('preparing done')
        calback()
    }, 2000)
}

function pay() {
    setTimeout(() => {
        console.log('payment done');

    }, 2000)
}

order(() => {
    prepare(() => {
        pay()
    })
})
//output-
// ordering done - after 2s
// preparing done =- after 2s(with order)
// payment done - after 3s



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