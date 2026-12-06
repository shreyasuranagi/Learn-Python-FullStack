//! sync tasks

// console.log('start')
// function handledata()
// {
//     for(let i=0; i<1234456788; i++)
//     {}
//     console.log('done with data dealing');
    
// }
// handledata()
// console.log('imp data');
// console.log('done function');
// console.log('end');

//! timing functions - used to give estimate of time, delays and ranges 
//! they are provided by the webbrowser api/node api/env api 

//! settimeout - used to execute a callback funciton after a delay of the speicfied ms
//! executs exactly once

// console.log('start');
// function handledata(){
//     console.log('done dealing with data');
// }
// setTimeout(handledata,5000)
// console.log('imp data')
// console.log('done with function');
// console.log('end');


//! clearTimeout - used to clear the delay timer set by setTimeout using the timerID returned by the setTimeout function
//! in other words, it basically cancels the scheduling of the timer before the 5s delay of the timer finsishes
//! BUT here it wont even get executed cos it eists as a callback fucntion inside setTImeout and it wont get called as it cleared before 5s

// console.log('start');
// function handledata()
// {
//     console.log('done dealing with data');
// }
// timerid = setTimeout(handledata,5000)
// clearTimeout(timerid)
// console.log('imp data')
// console.log('end');
//*output
// start
// imp data
// end

// ----------------------------------------


// console.log('start');
// function handledata()
// {
//     console.log('done dealing with data');
// }
// timerid = setTimeout(handledata,5000)
// setTimeout(()=>clearTimeout(timerid),2000)
// console.log('imp data')
// console.log('end');
//*output- 
// start
// imp data
// end
//waits for 3s


// ----------------------------------------


// console.log('start');
// function handledata()
// {
//     console.log('done dealing with data');
    
// }
// timerid = setTimeout(handledata,5000)
// setTimeout(()=>clearTimeout(timerid),7000)
// console.log('imp data')
// console.log('end');
//*output-
// start
// imp data
// end
// done dealing with data
// waits for 2s remaining


// ----------------------------------------


//! setInterval - repeatedly executes the callback function at specific intervals
//! -repeats n no of time 

// console.log('start');
// function handledata(){
//     console.log('done dealig with data');
    
// }
// console.log('imp data');
// setInterval(handledata,2000);
// console.log('end')
//*otuput-
// start
// imp data
// end
// done dealig with data
// done dealig with data
// done dealig with data


// ----------------------------------------



