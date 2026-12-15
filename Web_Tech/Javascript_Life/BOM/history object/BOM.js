//! window.alert()
let f=window.alert('LOgged in successfully')
console.log(f) //undefined - returns nothing

//! window.confirm() - ok=true, cancel=false
let b=window.confirm('are you old enough?')
console.log(b) //true


document.getElementsByTagName('button')[0].addEventListener('click',()=>{
    window.alert('hello! did you click?')
})

//! window.prompt()
let age = window.prompt('wats your age?')
console.log(age)
console.log(typeof age)

//! widnow.open()
// document.getElementsByTagName('button')[0].addEventListener('click',()=>{
//     window.open('https://www.google.com','_blank', "width:200px, height:500px")
// })

//! widnow.close()
document.getElementsByTagName('button')[0].addEventListener('click',()=>{
    window.close()
})

//~ LOCATION object

// console.log(location.href)
// console.log(location.hostname)
// console.log(location.path)
// console.log(location.port)

// location.assign('https://www.instagram.com')

// location.reload()

document.getElementsByTagName('button')[1].addEventListener('click', handlereload)
function handlereload(e){
    location.reload()
}

//! setItem()
let email="suranagis@outlook.com"
let password='123s'

localStorage.setItem(email,password)
localStorage.setItem('product','apples')


//! getItem()
let stored=localStorage.key(0)
console.log(stored)
console.log(localStorage.key(1))
stored=localStorage.getItem('product')
console.log(stored)
stored=localStorage.getItem(email)
console.log(stored)


//~ session storage 
let e="suggi@outlook.com"
let p='s123s'

sessionStorage.setItem(e,p)

let r = sessionStorage.getItem(e)
console.log(r)
console.log(sessionStorage.key(0))



