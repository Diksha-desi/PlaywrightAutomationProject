/*
 var, let ,const 

 1) scope
 2) declaration/value assignment
 3) re-declaration 
 4)re-assignemnt or re-initilizaion
 5) hoisting
*/

// scope 
/**
 *  var keyword --> its scope is at  block level and also outside block level(function level)
 * let and const --> its scope is only at block level 
 */
/**
 *  function  ---> function is used to perform a specific task one or multiple time 
 */

function getData() {

    // let  age=50
    if (true)   // condition 
    {
        // var a = 10                    // if block 
        // console.log(a)

        // let b=20
        // console.log(b)

        //  const c=40
        //  console.log(c)

        //console.log(age)
    }

    // console.log(age)

    // function block 
    //console.log(a)
    // console.log(b)
    //console.log(c)
}

//getData()  // calling of function 
//getData()  // calling of function 


// 2) declaration or value assignment 
/**
 *   var and let --> can be declared without inilization   (undefined )
 *   const --->  must be inilized at the time of declartion 
 */

var x   // declaration of variable 
console.log(x)
x = 40
console.log(x)

let y
console.log(y)
y = 44
console.log(y)

const z = 45
console.log(z)

// 3) re-declartion 

/**
 *   var ---> re-declaration allowed 
 *  let and const ---> redeclariton not allowed 
 */
var city = 'mumbai'
var city = 'delhi'
console.log(city)

let country = 'india'
// let country

const planet = 'earth'
// const planet

// 4) re-inilization  or re-assignement 
/**
 *  var and let ---> re - inilization is allowed 
 *  const ----> re-inilization  not allowed 
 */
var age = 30
age = 40
console.log(age)

let agenew = 50
agenew = 60
console.log(agenew)

const agefinal = 50
// agefinal=90
// console.log(agefinal)



// 5) hoisting   ---> without inilization the variable , calling the variable 

/**
 *  var ---> hoisting  ---> undefiend output
 *  let and const --->Cannot access variable  before initialization
 */
//   console.log(k)
//   var k=10
//   console.log(k)



//   console.log(l)
//   let l=10
//   console.log(l)


//console.log(m)
const m = 10
console.log(m)