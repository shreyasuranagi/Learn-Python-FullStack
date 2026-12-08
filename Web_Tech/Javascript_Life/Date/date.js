// let date =  new Date()
// console.log(date); //2026-12-02T06:15:52.881Z


//custome date
// let date = new Date("2024-02-12") //string format count starts from 1
// console.log(date); //2024-02-12T00:00:00.000Z


// let date =  new Date(2026,6,7)
// console.log(date); //2026-07-06T18:30:00.000Z //! what

// let date=new Date('12-12-2024')
// console.log(date); //2024-12-11T18:30:00.000Z //! what


//Date methods
// let date = new Date()
// console.log(date);
// console.log('Date is:',date.getDate());
// console.log('Day is: ',date.getDay());
// console.log('Month is: ',date.getMonth() + 1);
// console.log('Year is:  ',date.getFullYear());
// console.log('Time is: ',date.getTime());
// console.log('Hour is: ',date.getHours());
// console.log('Minutes is: ',date.getMinutes());
// console.log('Seconds is: ',date.getSeconds());
// console.log('Milliseconds is: ',date.getMilliseconds());

// console.log('UTC Date: ',date.getUTCDate())
// console.log('UTC Day: ',date.getUTCDay())
// console.log('UTC Month: ',date.getUTCMonth())
// console.log('UTC Hours: ',date.getUTCHours())
// console.log('UTC Hours: ',date.toUTCString());
// console.log('string" ',date.toString()); //string"  Wed Dec 02 2026 12:04:37 GMT+0530 (India Standard Time)


//set  methods
// let date1= new Date()
// date1.setFullYear(2012)
// console.log(date1); //2012-12-02T06:45:18.213Z 
// console.log(date1.setMonth(4));
// console.log(date1); //2012-05-02T06:46:29.223Z
// console.log(date1.setDate(12));
// console.log(date1); //2012-05-02T06:42:56.985Z

// console.log(date1.setHours(24));
// console.log(date1); //2012-05-12T18:48:57.260Z
// console.log(date1.setMinutes(22));
// console.log(date1); //2012-05-12T18:48:57.260Z



// ----------------------------------------



//! on onecompiler

//!get
// let date=new Date('2021-03-04')
// console.log(date)

// date.setHours(13)
// console.log(date)

// date.setMonth(7)
// console.log(date)

// date.setDate(25)
// console.log(date)

// date.setFullYear(2022)
// console.log(date)
/*
2021-03-04T00:00:00.000Z
2021-03-04T13:00:00.000Z
2021-08-04T13:00:00.000Z
2021-08-25T13:00:00.000Z
2022-08-25T13:00:00.000Z
*/

//!set
// let date=new Date()
// console.log(date)

// date.setHours(24)
// console.log(date)

// date.setMinutes(22)
// console.log(date)

/*
2026-12-03T02:51:18.843Z
2026-12-04T00:51:18.843Z
2026-12-04T00:22:18.843Z
*/



//! try again in VSCODE - set Date methods
//!settime
let date=new Date('2021-03-04')
console.log(date)

date.setHours(13)
console.log(date) //didnt work

date.setMonth(7)
console.log(date)

date.setDate(25)
console.log(date)

date.setFullYear(2022)
console.log(date)

//!set
let date1=new Date()
console.log(date1)

date1.setHours(24) // works diff on both 
console.log(date1)

date1.setMinutes(22) //works diff on both 
console.log(date1)
 
//*output-
// 2021-03-04T00:00:00.000Z
// 2021-03-04T08:00:00.000Z
// 2021-08-04T08:00:00.000Z
// 2021-08-25T08:00:00.000Z
// 2022-08-25T08:00:00.000Z
// 2026-12-08T05:18:28.581Z
// 2026-12-08T19:18:28.581Z
// 2026-12-08T18:52:28.581Z