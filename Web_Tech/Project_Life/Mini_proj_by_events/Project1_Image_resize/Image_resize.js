let img = document.getElementById('imgurl')
let imageurl = ''

img.addEventListener('change', handleInput)

function handleInput(e) {
    console.log(e)
    e.preventDefault()
    console.log('reading input')
    console.log(e.target.value)
    imageurl = e.target.value
}

let btn = document.getElementsByTagName('button')[0]

btn.addEventListener('click', handleSubmit)

function handleSubmit(e){
    e.preventDefault() //!most important
    console.log(e)
    console.log('Submitted') 

    //IMGAE creation
    let img = document.createElement('img')
    let resize=document.createElement('button')
    let dp=document.createElement('button')
    let br=document.createElement('br')

    resize.innerText='Resize'
    dp.innerText='Convert to DP'

    img.setAttribute('src',imageurl)
    img.setAttribute('alt','some_image_here')

    img.style.width='150px'
    img.style.height='150px'
    img.style.borderRadius='10%'
    img.style.border='2px ridge black'
    img.style.marginLeft="calc(50vw - 150px)"

    resize.style.marginLeft='38%'
    dp.style.marginLeft='5px'

    document.body.append(img)
    document.body.append(br)
    document.body.append(resize)
    document.body.append(dp)

    function handleResize(){
        img.style.width='240px'
        img.style.height='240px'
        // document.body.append(img)
        console.log('resized')
            resize.style.marginLeft='42%'
    dp.style.marginLeft='5px'
    }

    function handleDP(){
        img.style.borderRadius='50%'
        console.log('changed to DP style')
    }

    resize.addEventListener('click',handleResize)
    dp.addEventListener('click',handleDP)

    console.log('rendered successfully the image')
}


//! alternative way

// function handleSubmit(e) {
//     e.preventDefault()
//     bod = document.getElementsByTagName('body')[0]

//     bod.style.display = 'flex'
//     bod.style.flexDirection = 'column'
//     bod.style.justifyContent = 'center'
//     bod.style.alignItems = 'center'

//     console.log(e)
//     console.log('Submitted')
//     let d = document.createElement('div')
//     console.log('imageurl:', imageurl)
//     d.innerHTML = `
//     <img width='100' height='100' src="${imageurl}" alt='some image here'>
//     <br>
//     <button>Resize</button>
//     <button>Change to DP</button>
//     `
//     document.body.append(d)
//     let b = document.getElementsByTagName('button')
//     let b1 = b[1]
//     let b2 = b[2]
//     b1.addEventListener('click', handleResize)
//     b2.addEventListener('click', handleDP)
//     let i=document.getElementsByTagName('img')[0]
//     function handleResize() {
//         i.style.width = '240px'
//         i.style.height = '240px'
//         // document.body.append(img)
//         console.log('resized')
//         b1.style.marginLeft = '42%'
//         b2.style.marginLeft = '5px'
//     }

//     function handleDP() {
//         i.style.borderRadius = '50%'
//         console.log('changed to DP style')
//     }

// }

