//! targeting the elements

let inp = document.getElementsByTagName('input')[0]
console.log(inp)
let afterColor=''
afterColor = document.getElementsByTagName('body')[0].style.backgroundColor
inp.addEventListener('change',(e)=>{   
    e.preventDefault()

})

let btn2 = document.getElementsByClassName('btn2')[0]
console.log(btn2)

let btn1=document.getElementsByClassName('btn1')[0]
console.log(btn1)

let p=document.getElementsByClassName('message')[0] 



//! handling the event
btn2.addEventListener('click',handleApply)

function handleApply(e){
    e.preventDefault()
    console.log(e)
    console.log('apply button clicked')

    p.innerText=''
    let value = inp.value ;
    console.log(value)

    let beforeColor = document.getElementsByTagName('body')[0].style.backgroundColor

    value = value==='white'?'skyblue':value; //! short circuit operator as it is not appropriate to display white

    document.getElementsByTagName('body')[0].style.backgroundColor=value;

    afterColor = document.getElementsByTagName('body')[0].style.backgroundColor

    console.log('beforecolor:',beforeColor)
    console.log('after color:',afterColor)

    if (beforeColor===afterColor){
        console.log('colors are same')    
        p.innerText='enter a valid color!'
        setTimeout(()=>{
            p.innerText=''
        },2000)    
    }   
    inp.value=''
}


//! handling the random button

btn1.addEventListener('click',handleRandom)

function handleRandom(){
    p.innerText=''
    let r = Math.floor(Math.random()*256)
    let g = Math.floor(Math.random()*256)
    let b = Math.floor(Math.random()*256)

    document.getElementsByTagName('body')[0].style.backgroundColor= `rgb(${r},${g},${b})`
    
    inp.value=`rgb(${r},${g},${b})`
}



//! false case input - not a valid color - message




