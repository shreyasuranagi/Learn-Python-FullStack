// let p = new Promise((resolve, reject) => {
//     resolve('yay')
// })
// console.log(p);
// console.log(Object.keys(p));

// order()
//     .then((data) => {
//         console.log(data)
//         return preparefood()
//     })
//     .then(() => {
//         return pay()
//             .catch((err) => { console.log(err) })
//     })



//! create  adownlaod file that returns a Promise, resolve if success, reject if it fails 

download_status = 'success'
function downloadfile() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (download_status == 'success') {
                let data = 'file.xyz'
                resolve({status:'SUCCESS',d:data})
            }
            else {
                reject('FAIL')
            }
        }, 2000)
    })
}

// downloadfile()
//     .then((data) => {
//         console.log(data.status, data.d)
//     })
//     .catch((err) => {
//         console.log(err)
//     })

// async function handledownload(){
//     try{

//         let d = await downloadfile();
//         console.log(d)
//         console.log(d.status)
//     }
//     catch(err){
//         console.log(err)
//     }

// }
// handledownload()


// ----------------------------------------

//! - [ ]  User Registration (Moderate–Hard)

// Create a Promise-based registration system:

// - Validate details.
// - Check email availability.
// - Create account.
// - Send verification email.
// - Display confirmation.

