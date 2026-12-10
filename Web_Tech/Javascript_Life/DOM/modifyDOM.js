// let s = document.getElementsByTagName('section')[0]
// console.log(s)

//~ innerHTML -get content
// console.log(s.innerHTML)
// console.log(typeof s.innerHTML)
//* output - 
/*
<h1 class="heading">heading 1</h1>
<h1 class="heading">heading 2</h1>
<h1 class="heading">heading 3</h1>
<h1 class="heading">heading 4</h1>
*/


// s.innerHTML = '<h6>modified</h6>'
//*output- 
//inside section only h6 element with modified as text

//~ innerText - get html content
// console.log(s.innerText)
//*output
//heading 1
// heading 2
// heading 3
// heading 4


// s.innerText = '<h6>modified</h6>'

// s.innerHTML = "<img src='./image_snip.jpg'>"


//~ applying styles 

// let s = document.getElementsByTagName('section')[0] 
// s.style.backgroundColor='beige'

// let h=document.querySelector('h1')
// console.log(h)
// h.style.color='green'

// s.style.fontSize = '9px'

// let specific_head=document.querySelector('section :nth-child(2)')
// console.log(specific_head)
// specific_head.style.color='pink'

//! try tag name
// let s=document.getElementsByTagName('section')
// console.log(s)
// console.log(s[0])
// sh=s[0].getElementById('specific')
// console.log(sh)
// sh.style.color='blue'


//~ modifying attributes - get attribute 

// let image = document.getElementsByTagName('img')[0]
// console.log(image.getAttribute('alt'))
// console.log(image.getAttribute('src'))
//*output-
// screenshot
// modifyDOM.js:56 ./image_snip.jpg


//~ modifying attributes - set attributes
// let image = document.getElementsByTagName('img')[0]
// image.setAttribute('alt','modified screenshort name')
// console.log(image.getAttribute('alt'))

// image.setAttribute('src','./new_image.jpg')

//~ modifyign attributes - removing an attribute

// let img = document.getElementsByTagName('img')[0]
// img.removeAttribute('src')

//~ hasAttribute()

// let image=document.getElementsByTagName('img')
// console.log(image[0].hasAttribute('src'))


//~ creating an HTLML element

// let p = document.createElement('p')
// console.log(p) //<p></p>

// p.innerText='this is paragraph data here'

// //ADDING TO BODY
// console.log(p)
// document.body.append(p) // inserted after the script tag

// //ADDING TO SECTION 
// //! check the error
// let p = document.createElement('p')
// p.innerText = 'this is para2 inside section'
// let s=document.getElementsByTagName('section')[0]
// s.append(p)


//! create a video tag, insert the data, append data

// let v = document.createElement('video')
// v.innerHTML=
// `
// <source src="./382582_medium.mp4 "></source>
// `


// v.setAttribute('controls','')
// v.setAttribute('height','300px')
// v.setAttribute('width','400px')

// v.setAttribute('autoplay','')
// v.setAttribute('preload','metadata')
// document.body.append(v)


//! TASK - include video tag and multiple video sources 

//! long method
// let velem = document.createElement('video')
// document.body.append(velem)

// let s1 = document.createElement('source')
// velem.append(s1)
// let s2 = document.createElement('source')
// velem.append(s2)

// console.log(velem.getElementsByTagName('source'))
// let slist1=velem.getElementsByTagName('source')[0]
// console.log(slist) 

// slist1.setAttribute('src','./382582_medium.mp4')
// slist1.setAttribute('controls','')
// slist1.setAttribute('width','100')
// slist1.setAttribute('height','300')
// //slist1.setAttribute("width=100px,height=300px") // doesnt work




//! shorter way-TASK
let v = document.createElement('video')
v.setAttribute('controls','')
v.setAttribute('height','100')
v.setAttribute('width','300')

v.innerHTML=
`
<source src='https://cdn.pixabay.com/video/2026/11/17/389807_large.mp4'>
<source src='./382582_medium.mp4'>
<source src='https://cdn.pixabay.com/video/2026/11/17/389807_large.mp4'>
`
document.body.append(v)

