//1:- Push:- The push() method is used to add one or more elements to the end of an array. 
// It modifies the original array and returns the new length of the array.
let arr1=[12,45,7]

arr1.push(34,'Javascript',true)

console.log(arr1)
//2:- Pop:- The pop() method is used to remove the last element from an array.
// It modifies the original array and returns the removed element.
let arr2=[12,45,7]
console.log(arr2.pop())
console.log(arr2)
//shift:- The shift() method is used to remove the first element from an array.
// It modifies the original array and returns the removed element.
let arr3=[12,45,7]
console.log(arr3.shift())
console.log(arr3)   
//unshift:- The unshift() method is used to add one or more elements to the beginning of an array.
// It modifies the original array and returns the new length of the array.
let arr4=[12,45,7]
console.log(arr4.unshift(34,'Javascript',true))
console.log(arr4)   
//concate:- The concat() method is used to merge two or more arrays.
// It does not modify the original arrays and returns a new array.
let arr5=[12,45,7]
let arr6=[34,56,89]
let arr7=arr5.concat(arr6)
console.log(arr7)
//slice:- The slice() method is used to extract a portion of an array into a new array.
// It does not modify the original array and returns a new array.
let arr8=[12,45,7,34,56,89] 
console.log(arr8.slice(2,5))
//splice:- The splice() method is used to add or remove elements from an array.
// It modifies the original array and returns an array containing the removed elements.
let arr9=[12,45,7,34,56,89]     
console.log(arr9.splice(2,3))
console.log(arr9)
console.log(arr9.splice(2,0,100,200))///it means at poistion 2 we are deleting 0 element and adding 100 and 200
console.log(arr9)

//indexOf:- The indexOf() method is used to find the index of the first occurrence of a specified element in an array.
// It returns -1 if the element is not found.
let arr10=[12,45,7,34,56,89] 
console.log(arr10.indexOf(34))
console.log(arr10.indexOf(100))//-1 
//includes:- The includes() method is used to check if an array contains a specified element.
// It returns true if the element is found, otherwise it returns false.
let arr11=[12,45,7,34,56,89] 
console.log(arr11.includes(34))
console.log(arr11.includes(100))//false

//tostring:- The toString() method is used to convert an array to a string.
// It returns a string representation of the array elements, separated by commas.
let arr12=[12,45,7,34,56,89]        
let result=arr12.toString()
console.log(typeof(result))
