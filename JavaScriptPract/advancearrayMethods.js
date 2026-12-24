//Advance Methods in Array
//forEach():- The forEach() method is an array method that allows you to iterate over each element of an array and perform a specified action on each element. It takes a callback function as an argument, which is executed for each element in the array. The forEach() method does not return a new array;
//  it simply executes the provided function for each element in the original array.
//fruits is value and ind is index and fruits3 is array name
let fruits3 = ['apple','banana','mango','grapes']
fruits3.forEach(function(fruit,ind,fruits3){
    console.log(fruit,ind,fruits3)
})

//map():- The map() method is an array method that creates a new array by applying a provided function to each element of the original array. 
// It takes a callback function as an argument, which is executed for each element in the array. 
// The map() method returns a new array containing the results of applying the function to each element.
let fruits4 = ['apple','banana','mango','grapes']
console.log(fruits4)
let newFruits = fruits4.map(function(fruit,ind,fruits4){
    return fruit.toUpperCase()
   // return fruit*2
    
})
console.log('New Fruits are:',newFruits)

//filter():- The filter() method is an array method that creates a new array containing all elements of the original array that pass a specified test implemented by a provided function.
// It takes a callback function as an argument, which is executed for each element in the array. 
// The filter() method returns a new array containing only the elements that satisfy the condition defined in the callback function.    
let fruits5 = ['apple','banana','mango','grapes']
let newFruits1 = fruits5.filter(function(fruit,ind,fruits5){
    //return fruit.length>5
    //return fruit%2==0;
    return fruit.includes('a')
})
console.log('Filtered Fruits are:',newFruits1)

//reduce():- The reduce() method is an array method that applies a provided function to each element of the array (from left to right) to reduce the array to a single value.
// It takes a callback function as an argument, which is executed for each element in the array. 
// The reduce() method returns a single value that is the result of applying the function to all elements of the array. 
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce(function(accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log('Sum of numbers is:', sum);

//some():- The some() method is an array method that tests whether at least one element in the array passes a specified test implemented by a provided function.
// It takes a callback function as an argument, which is executed for each element in the array. 
// The some() method returns true if at least one element satisfies the condition defined in the callback function; otherwise, it returns false.    

let numbers1 = [1, 2, 3, 4, 5];
let hasEvenNumber = numbers1.some(function(number) {
  return number % 2 === 0;
});
console.log('Has even number:', hasEvenNumber);

//every():- The every() method is an array method that tests whether all elements in the array pass a specified test implemented by a provided function.        
let numbers2 = [2, 4, 6, 8, 10];
let allEvenNumbers = numbers2.every(function(number) {
  return number % 2 === 0;
});
console.log('All numbers are even:', allEvenNumbers);