// 1. generate an OTP 
// 2. create a dice 
// 3. compare 2 dates and get which date is earlier
// 4. calculate the difference between 2 dates in days 
// 5. extract the random array elements 66


//! 1. generate the otp

//generatee a 6 digit otp - range 000000 - 999999
console.log('--problem 1:--');

let min=0
let max=999999
console.log(Math.floor( Math.random()*(max-min+1)) + min)
console.log()

// ----------------------------------------

//! 2. create a dice - randomly gerneate 1-6 values when the dice is rolled
console.log('--problem 2:--')
function roll_dice()
{
    console.log( 'Dice number:',Math.floor( Math.random()*6)+1)
}
roll_dice()
console.log()

// ----------------------------------------


//! 3. compare 2 dates and get which date is earlier
console.log('--problem 3:--');

let date1 = new Date('2026-12-03')
let date2 = new Date('2026-12-31')

console.log(date1);
console.log(date2);

console.log('earlier date is:');
if (date1<date2) console.log(date1);
else console.log(date2);
console.log()

// ----------------------------------------


//! 4. calculate the difference between 2 dates in days 
console.log('--problem 4:--');


let d1 = new Date('2026-12-03')
let d2 = new Date('2026-12-31')

console.log(d1);
console.log(d2);

let ms = Math.abs(d1-d2)
// console.log('Time in milli seconds:',ms)

//METHOD 1

let s= ms/1000
// console.log('seconds:',s);
// console.log('minutes:',s/60);
// console.log('hours:',(s/60)/60);
console.log('days:',((s/60)/60)/24);

console.log()

// ----------------------------------------


//! 5. extract the random array elements 

console.log('--problem 5:--');

let arr=[100,45,'hello','sunny day',2.5,false]

console.log('Original array:',arr);

console.log('SINGLE random element: ',arr[ Math.floor( Math.random()*arr.length) + 0]);

console.log('Extracting  5 random elements:');
for(let i=0; i<5; i++){
    console.log('Ranfom element: ',arr[ Math.floor( Math.random()*arr.length) + 0]);

}

