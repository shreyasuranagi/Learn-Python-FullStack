// let secondsLeft = 5;
// let saleActive = true;

// 1. Log remaining seconds every 1000ms; stop once secondsLeft reaches 0
// 2. Schedule a fallback timer after 3500ms that cancels the interval early if still running
// 3. Ensure a final "Sale ended" log runs and saleActive becomes false
// 4. Write a helper function resetSaleTimer(timerId) that safely clears a timer if present

//1 1. Log remaining seconds every 1000ms; stop once secondsLeft reaches 0
// function printtime(){
//     console.log(secondsLeft);
//     secondsLeft-=1
//     if (secondsLeft==0){
//         clearInterval(tid)
//     }
// }
// let tid=setInterval(printtime,1000)
//*output-
// 5
// 4
// 3
// 2
// 1



//2 2. Schedule a fallback timer after 3500ms that cancels the interval early if still running
// function printtime(){
//     console.log(secondsLeft);
//     secondsLeft-=1
//     if (secondsLeft==0){
//         clearInterval(tid)
//     }
// }
// let tid=setInterval(printtime,1000)
// setTimeout(()=>{
//     clearInterval(tid)
// },3500)
//*out-
// 5
// 4
// 3


// 3. Ensure a final "Sale ended" log runs and saleActive becomes false
// function printtime(){
//     console.log(secondsLeft);
//     secondsLeft-=1
//     if (secondsLeft==0){
//         clearInterval(tid)
//         salesActive=false
//         console.log("salesended");
        
//     }
// }
// let tid=setInterval(printtime,1000)


// 4. Write a helper function resetSaleTimer(timerId) that safely clears a timer if present


// function resetSalesTimer(timerId){
//     clearInterval(timerId)
// }

// function printtime(){
//     console.log(secondsLeft);
//     secondsLeft-=1
//     if (secondsLeft==0){
//         resetSalesTimer(tid)
//     }
// }
// if (saleActive) {console.log('active');}

// let tid=setInterval(printtime,1000)


// ----------------------------------------
// ----------------------------------------
// ----------------------------------------


// 1. Simulate typing "re", "rea", "react" with setTimeout delays (0ms, 100ms, 200ms)
//    so ONLY the final query ("react") triggers search() after a 300ms pause
// 2. Poll checkStatus() every 500ms; stop automatically after 3 attempts or when ready === true
// 3. Cancel an in-flight debounce timer mid-way using clearTimeout 

//1
let tid=null
function search(text){
    console.log("searchign database for the :",text);
    
}
function typing(text){
    console.log(text);
    clearTimeout(tid)
    tid=setTimeout(()=>search(text),300)

}

setTimeout(()=>typing('re'),0)
setTimeout(()=>typing('rea'),100)
setTimeout(()=>typing('react'),200)
setTimeout(()=>typing,300)

//
// If clearTimeout(debounceTimerId) did not cancel the earlier timers, each closure would still remember and log its own text ("re", then "rea", then "react") when its 300 ms timer expired.
// Because clearTimeout cancels the earlier timers, only the "react" closure survives long enough to run runSearch("react").

// 2. Poll checkStatus() every 500ms; stop automatically after 3 attempts or when ready === true 


// 3. Cancel an in-flight debounce timer mid-way using clearTimeout 


// ----------------------------------------
// ----------------------------------------
// ----------------------------------------

const notifications = [
  { id: 101, message: "Payment received" },
  { id: 102, message: "Order packed" },
  { id: 103, message: "Out for delivery" }
];

// 1. Show one notification every 1000ms using setInterval; stop after all 3 are shown
// 2. For each shown notification, schedule an auto-dismiss after 2000ms via setTimeout
// 3. Cancel auto-dismiss for id 102 after 500ms using clearTimeout (simulating manual close)


function shownotification(i){
    console.log(n[i])
}

setInterval(()=>shownotification(i),1000)