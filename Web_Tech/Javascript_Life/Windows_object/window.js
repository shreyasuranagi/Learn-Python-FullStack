//! acess global object - window in Browser environment
// console.log(window)

// console.log(this) // {} 
/*

alert
: 
ƒ alert()
atob
: 
ƒ atob()
blur
: 
ƒ blur()
btoa
: 
ƒ btoa()
caches
: 
CacheStorage
[[Prototype]]
: 
CacheStorage
*/


//! access the global object - in Node  env - use global keyword
// console.log(window) //error
// console.log(global)
/*

<ref *1> Object [global] {
  global: [Circular *1],
  clearImmediate: [Function: clearImmediate],
  setImmediate: [Function: setImmediate] {
    [Symbol(nodejs.util.promisify.custom)]: [Getter]
  },
  clearInterval: [Function: clearInterval],
  clearTimeout: [Function: clearTimeout],
  setInterval: [Function: setInterval],
  setTimeout: [Function: setTimeout] {
    [Symbol(nodejs.util.promisify.custom)]: [Getter]
  },
  queueMicrotask: [Function: queueMicrotask],
  structuredClone: [Function: structuredClone],
  atob: [Function: atob],
  btoa: [Function: btoa],
  performance: [Getter/Setter],
  fetch: [Function: fetch],
  navigator: [Getter],
  crypto: [Getter]
}
*/

//! access the global object in ANY environment - node, browser, dino,...etc - globalThis

// console.log(globalThis)

//output-
//on both browser console
//and on node output

//! FEATURES on WINDOW

// console.log(window.screen.availWidth) //1366
// console.log(window.screen.availHeight) //768

// console.log(globalThis.screen.availHeight) //ypeError: Cannot read properties of undefined (reading 'availHeight')


// console.log(window.innerHeight); //768
// console.log(window.innerWidth); //1366

console.log(window.location)
// gives location object
// Location {ancestorOrigins: DOMStringList, href: 'http://127.0.0.1:5500/Web_Tech/Javascript_Life/Windows_object/window.html', origin: 'http://127.0.0.1:5500', protocol: 'http:', host: '127.0.0.1:5500', …}

console.log(window.location.port);
console.log(window.location.href);
console.log(window.location.pathname);

/*
5500
window.js:80 http://127.0.0.1:5500/Web_Tech/Javascript_Life/Windows_object/window.html
window.js:81 /Web_Tech/Javascript_Life/Windows_object/window.html
*/


// console.log(window.AudioListener);


// console.log(window);

// console.log(window.onclick); //null accespts a callback function

// window.localStorage.length=1
// console.log(window.localStorage.length) //0 couldnt set it 









