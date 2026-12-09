//! reverse a string

//inplace
// let s='hello there'
// console.log(s.split('').reverse().join(''))

// let s='hello there'
// rev=''
// for(let i=0; i<s.length; i++)
// {
//     rev=s[i]+rev
// }
// console.log(rev)


// ----------------------------------------

//! check palindrome 

//two pointer


//using methods
// let s='madam'
// console.log(s.split('').reverse().join('')==s)


//loop
// let s='malayalam'
// rev=''
// for(let i=0; i<s.length; i++)
// {
//     rev=s[i]+rev
// }
// console.log(rev==s)



//////////

//! REAL WORLD STRING CHALLENGES

//FIND INDEX WEHRE THE CSS CLASS NAME OCCURS

// // let html = "<h1 id='head' class='heading'>Heading</h1>"
// // let html = "<h1 id='head' class  ='heading'>Heading</h1>"
// // let html = "<h1 id='head' class=  'heading'>Heading</h1>"
// // let html = "<h1 id='head' class='  heading  '>Heading</h1>"
// // let html = "<h1 id='head' class='heading'>Heading</h1>"
// console.log(html)
// let i=(html.indexOf('class'))
// console.log(i)
// i=i+5
// console.log(i)
// i=html.indexOf('=',i)
// console.log(i)
// i=html.indexOf("'",i+1)
// console.log(i)
// console.log(html.substring(i+1,html.indexOf("'",i+1)))

