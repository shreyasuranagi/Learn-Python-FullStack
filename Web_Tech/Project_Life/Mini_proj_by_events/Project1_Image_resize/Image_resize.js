let img = document.getElementById('imgurl')
let imageurl=''

img.addEventListener('change',handleInput)

function handleInput(e){
    console.log(e)
    e.preventDefault()
    console.log('reading input')
    console.log(e.target.value)
    imageurl=e.target.value
}

let btn= document.getElementsByTagName('button')[0]

btn.addEventListener('click',handleSubmit)

function handleSubmit(e){
    e.preventDefault() //!most important
    console.log(e)
    console.log('Submitted')
    

    //LAYOUT CREATION

    //IMGAE creation
    let img = document.createElement('img')

    img.setAttribute('src',imageurl)
    img.setAttribute('alt','some_image_here')

    img.style.width='150px'
    img.style.height='150px'
    img.style.borderRadius='10%'
    img.style.border='2px ridge black'

    document.body.append(img)
    console.log('rendered successfully the image')

    
}