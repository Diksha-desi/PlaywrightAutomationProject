//object:- An object is a collection of properties, where each property is defined as a key-value pair. Objects are used to represent real-world entities and their characteristics. 
// In JavaScript, objects can be created using object literals or constructors.
let person = {
    name: 'Diksha',
    age: 25,
    city: 'Pune',
    greet: function() {
        console.log('Hello, my name is ' + this.name);
    }   
}
person.greet()

console.log(person)
console.log(typeof(person))//object
//to fetch data from object , .dot convention is used to fetch data from object.
console.log(person.name)
person.age = 30
console.log(person.age)
//for in loop:- The for...in loop is used to iterate over the properties of an object. It allows you to access each property key and its corresponding value.
for(let i in person){
    console.log(i + " : " + person[i])
    
}
//client to server --> Chnage data in string ---> stringfy()

//JSON.stringfy()--->

const stringdata=JSON.stringify(person)
console.log("This is stringdata : ", stringdata)

//server to client ---> Parce()

const objectjson=JSON.parse(stringdata)
console.log(objectjson)