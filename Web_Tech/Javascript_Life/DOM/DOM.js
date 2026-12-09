//! dom netry point - document 
// console.log(window.document)
// console.log(document)


//! DOM Selecting HTML elements

//~ 1. getElementById('idname')

// let head = document.getElementById('heading')
// console.log(head);
// //*output-
// // DOM.js:11 <h1 id=​"heading">​Heading​</h1>​
// //& <h1 id="heading">Heading</h1> -> evne wiht uliple elemts havin same id

// let title = document.getElementById('title')
// console.log(title) //<title id="title">Document</title>


// ----------------------------------------


//~ getElementsByClassName('classname')

// let headings = document.getElementsByClassName('heading')
// console.log(headings)
/*
HTMLCollection(5) [h1.heading, h1.heading, h1.heading, h1.heading, h1.heading]
0
: 
h1.heading
1
: 
h1.heading
2
: 
h1.heading
3
: 
h1.heading
4
: 
h1.heading
length
: 
5
[[Prototype]]
: 
HTMLCollection
*/


// console.log(headings[2]) //<h1 class="heading">heading 3</h1>


//~ getElementsByTagName() 

let headings = document.getElementsByTagName('h1')
console.log(headings)
console.log(headings[0].accesskey)
//*output-

// HTMLCollection(5) [h1, h1, h1, h1, h1]
// 0
// : 
// h1
// 1
// : 
// h1
// 2
// : 
// h1
// 3
// : 
// h1
// 4
// : 
// h1
// length
// : 
// 5
// [[Prototype]]
// : 
// HTMLCollection


// ----------------------------------------

//~ querySelect()

// let head = document.querySelector('h1#abc')
// console.log(head) //<h1 id="abc">heading 2</h1>

// ----------------------------------------

//~ querySelect()

// let head = document.querySelectorAll('.abc')
// console.log(head)
//*output-

// NodeList(2) [h1.abc, h1.abc]
// 0
// : 
// h1.abc
// 1
// : 
// h1.abc
// length
// : 
// 2
// [[Prototype]]
// : 
// NodeList


// ----------------------------------------
// ----------------------------------------
// ----------------------------------------


//! MNAIPULATIN THE DOM

//~ .innerHTM - get or set html content

// let s = document.getElementsByTagName('section')
// console.log(s) // html collection section

// let s = document.getElementsByTagName('section')[0]
// console.log(s) // html collection section
//OR
// console.log(s.innerHTML)
/*
<h1>heading 1</h1>
        <h1 id="abc">heading 2</h1>
        <h1>heading 3</h1>
        <h1 id="abc">heading 4</h1>
        <h1>heading 5</h1>

        */

// s.innerHTML='<h5>modified content</h5>' //completely overwrites the content 
