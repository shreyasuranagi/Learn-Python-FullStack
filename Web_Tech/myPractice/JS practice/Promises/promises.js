let p = new Promise((resolve, reject) => {
    resolve('yay')
})
console.log(p);
console.log(Object.keys(p));

order()
    .then((data) => {
        console.log(data)
        return preparefood()
    })
    .then(() => {
        return pay()
            .catch((err) => { console.log(err) })
    })