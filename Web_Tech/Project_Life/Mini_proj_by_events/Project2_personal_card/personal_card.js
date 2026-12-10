

let b = document.getElementsByTagName('button')[0]

let nameVal = ''
let roleVal = ''
let descrVal = ''
let linVal = ''
let gitVal = ''
let picVal = ''
let phVal = ''

let fullname = document.getElementById('fullname')
let role = document.getElementById('role')
let descr = document.getElementById('descr')
let lin = document.getElementById('lin')
let git = document.getElementById('github')
let pic = document.getElementById('pic')
let phno = document.getElementById('phone')

b.addEventListener('click', handleSubmit)

fullname.addEventListener('change', handleName)

function handleName(e) {
    e.preventDefault()
    console.log('handlename')
    console.log(e)

}

function handleSubmit(e) {

    e.preventDefault()

    // console.log(e)
    // console.log(e.target.value)

    console.log('done submitting')

    console.log('fullname:', fullname)
    console.log('pic path:', pic)

    let fn = fullname.value;
    let r = role.value;
    let d = descr.value;
    let l = lin.value;
    let g = git.value;
    let p = pic.value;
    let phn = phno.value;

    card = document.getElementsByClassName('righthalf')[0]
    // https://www.artstation.com/artwork/RyobxE

    if (!p) {
        p = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9ChuGiAViwCesdfJd-licL_QNtgeR8CQaxH9eZzdWkw&s=10'
    }

    card.innerHTML =
        `
    <img src='${p}' alt='profile_pic'>
    <h1>${fn}</h1>
    <h4>Role: ${r}</h4>

    <div id='row'><p>Contact: ${phn}</p>
    <a href='${l}'>LinkedIn</a> <a href='${g}'>Github</a>
    </div>
    
    <p>${d}</p>

    `
    row = document.getElementById('row')
    row.style.display = 'flex'
    row.style.flexDirection = 'row'
    row.style.justifyContent = 'center'
    row.style.alignItems = 'center'
    row.style.gap = '10px'

    imge = document.getElementsByTagName('img')[0]
    imge.style.width = '150px'
    imge.style.height = '150px'
    imge.style.borderRadius = '50%'
    imge.style.border = '5px ridge black'

    para = card.getElementsByTagName('p')[1]
    para.style.paddingLeft = '45px'
    para.style.paddingRight = '45px'
    para.style.textAlign = 'justify'



}
