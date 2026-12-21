/**
 *  operators --> operators are pre defined symbol ,which are used to perform operation 
 * operand ---> operand are  data on which operation is perform 
 */

// Arithemetic operators 

 let a=10
 let b=5
 console.log('addition of numbers :',a+b)
// console.log('addition of numbers :'+ (a+b) )
console.log('subtraction of numbers :',a-b)
console.log('multiplication of numbers :',a*b)
console.log('division of numbers :',a/b)
console.log('modular of numbers :',a%b)     // output  is remainder 

// Logical operators 
/**
 *   and   or not
 *   &&    ||  !
 *  
 *  and                        or 
 *  i/p1    i/p2    o/p       o/p
 *    T       F      F         T
 *    F       T      F         T
 *    F       F      F         F
 *    T       T      T         T
 * 
 *   not 
 *  i/p    o/p
 *  T      F
 *  F      T 
 *  
 */

let c=true
let d=false

//console.log(c&&d)
// console.log(c||d)
//  console.log(!c)
//  console.log(!d)

// relational and comparison operators 
 
   let e=10
   let g='10'
   let f=20
//    console.log(e>f)
//    console.log(e<f)
//    console.log(e==f)
//    console.log(e!=f)

   console.log(e==g)  // comparison operator ---> compare only data 
   //console.log(e!=g)
   console.log(e===g) // strictly compar operator  ---> compare data and data types
   console.log(e!==g)


   // unary operator 
   /**
    *  increment 
    *  pre    ++a
    *  post    a++ 
    * 
    *       ++    --> 4 to 5              --    --->7 to 6 
    *  decrement 
    *   pre       --a
    *   post      a--
    */


   let h=30
   console.log(++h)
   console.log(++h)

   let i=40
   console.log(i++)
   console.log(i)

   let j=20
   console.log(--j)
   console.log(--j)

   let k=10
   console.log(k--)
   console.log(k)

   // ternary operator 
   /**
    *   condition ? expression 1: expression 2 
    * 1) if condition is true  ---> expression 1 
    * 2) if  condition is false ---> expression 2
    */

     let age=13

    let result= age>=18? 'adult':'minor'
    console.log(result)