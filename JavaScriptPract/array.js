//Array:- An array is a special variable, which can hold more than one value at a time. It is a data structure that can store a collection of elements, typically of the same type, in a single variable. Arrays are used to organize data so that related values can be easily accessed and manipulated.
let fruits = ['apple','banana','mango','grapes']
console.log(fruits[0]) //apple
console.log(fruits[1]) //banana
console.log(fruits[2]) //mango
console.log(fruits[3]) //grapes 
console.log(fruits.length) //4
console.log(fruits)
console.log(fruits[fruits.length-1]) //grapes
console.log(fruits.length-1) //mango
//For Loop:- The for loop is a control flow statement that allows code to be executed repeatedly based on a given Boolean condition. The for loop is used when the number of iterations is known beforehand. It consists of three parts: initialization, condition, and increment/decrement.
 //for loop to print the array elements
//  for (let i=0;i<fruits.length;i++){
//     console.log(fruits[i])
//  }

//for (let i=0;i<=fruits.length-1;i++){
//     console.log(fruits[i])
//  }

 for (let i=0;i<=3;i++){
    console.log(fruits[i])
 }

 //For in Loop :- The for...in loop is a control flow statement that allows code to be executed repeatedly based on a given Boolean condition.
 //  The for...in loop is used to iterate over the properties of an object or the elements of an array. 
 // It consists of three parts: initialization, condition, and increment/decrement.
 let fruits1 = ['a','b','m','g']
 for (let index1 in fruits1){
    console.log(fruits1[index1])
 }

 //For of Loop :- The for...of loop is a control flow statement that allows code to be executed repeatedly based on a given Boolean condition.
 // The for...of loop is used to iterate over the values of an iterable object, such as an array or a string. 
 // It consists of three parts: initialization, condition, and increment/decrement. 

 let fruits2 = ['a','b','m','g']
 for (let a of fruits2){
    console.log(a)
 }