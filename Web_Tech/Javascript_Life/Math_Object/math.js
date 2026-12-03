//! math object

//~ Math.PI

// let pi= Math.PI 
// console.log(pi) //3.141592653589793

//~ Rounding values

//value <0.5 rounds it down
//value >=0.5 rounds up the value 

// let a=-2.5
// console.log(Math.round(a)) //-2 rounds up
// let b=4.3
// console.log(Math.round(b)) //4
// let c=11.5
// console.log(Math.round(c)) //12
// let d=5n
// console.log(Math.round(d)) //TypeError: Cannot convert a BigInt value to a number


//! Math.floor() - always rounds down the value, no matter the decimal point

// console.log(Math.floor(-2.5)) //-3
// console.log(Math.floor(11.5)) //11
// console.log(Math.floor(10.9999)) //10
// console.log((Math.floor(-12.8))) // -13
// console.log((Math.floor(0)))  //0


//! Math.ceil() - roudns up the vlaue to the always, no matter the decimal point

// console.log(Math.ceil(2.5)); //3
// console.log(Math.ceil(-8.4)) //-8
// console.log(Math.ceil(4.0001)); //5



//! Math.trunc() - it removes the decimal point

// console.log(Math.trunc(10.99)); //10
// console.log(Math.trunc(10.00002)) //10
// let a=10.000000000000002
// console.log((a));

//! Math.min()

// console.log(Math.min(3,2.6,7,-0.1)); //-0.1
// console.log(Math.min(1,2,3,null,6)); //0
// console.log(Math.min([1,2,3])); //NaN 

//! Math.max()

// console.log(Math.max(2,5,3n,6)); //TypeError: Cannot convert a BigInt value to a number

// console.log(Math.max(2,6,4,2,6))  //6
// console.log((Math.max(5,Infinity,4))); //Infinity
// console.log(Math.max([1,2,3,4],[2,3,1,4])); //NaN
// console.log(Math.max([1,2,3,4],[2,3,1,4],6)); //NaN

//! Math.pow(base,exponent)
// console.log(Math.pow(10,3)); //1000
// console.log(Math.pow(10,-2)) //0.01
// console.log(Math.pow(12)); //Nan
// console.log(Math.pow(-2,-3)); //-0.125


//! Math.sqrt(val)

// console.log(Math.sqrt(9)); //3
// console.log(Math.sqrt(-9)); //NaN //! complex not supported

//! Math.cbrt(val)
// console.log(Math.cbrt(27)); //3
// console.log(Math.cbrt(-8)); //-2


//! Math.round()

// console.log(Math.random()) //0to 1

// 0.844240847074833
// 0.23262781811298994

//! 0-10 random numbers - 10 included or not?
// console.log(Math.random()*10); //2.5396457471516487
// console.log(Math.trunc(Math.random()*10)); //0

//! to generate random numbers between 0-10 10 inclusive
// console.log(Math.floor(Math.random()*11)


//! 1-10
// console.log(Math.random()*10 +1); /1.3501405821431391 
// console.log(Math.trunc(Math.random()*10+1)); //2 


//! any given range- both inclusive
// let min=3
// let max=6
// console.log(Math.random()*(max-min+1));
// console.log(Math.floor( Math.random()*(max-min+1))  + min);


//! Math.abs
// console.log(Math.abs(-1)); //1








