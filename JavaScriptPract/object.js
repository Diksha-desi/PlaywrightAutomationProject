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