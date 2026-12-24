//1:- Named Function:- A function in which name of function is given
/*Type:-
1:-Names function without parameter and without return type 
2:-Named function with parameter and without return type
3:-Named function without parameter and with return type
4:-Named function with parameter and with return type

*? */
//1:- Names function without parameter and without return type
function display(){
    console.log('Javascript is a programming language')
}
display()
//3:- Named function without parameter and with return type
function add(){
    let a=10
    let b=20
    let c=a+b
    return c
}
console.log(add())
//2:- Named function with parameter and without return type
function sum(a,b){
    let c= a+b
    console.log(c)
}
sum(10,20)
//4:- Named function with parameter and with return type
function mul(d,e){
    let f=d*e
    return f

}
console.log(mul(10,20))


//Unnamed function:- A function in which name of function is not given
/*Type:-
1:-Unnamed function without parameter and without return type 
2:-Unnamed function with parameter and without return type
3:-Unnamed function without parameter and with return type
4:-Unnamed function with parameter and with return type*/

//1:-Unnamed function without parameter and without return type

let message = function(){
let a= 10
let b=20
let c =a+b
console.log(c)
}
message()

//2:-Unnamed function with parameter and without return type
let sum1= function(c,v){
    let k =c+v
    console.log(k)
}
sum1(10,56)

//3:-Unnamed function without parameter and with return type
let div = function(){
    let h= 20
    let j=40
    let p=h/j
    return p

}
console.log(div())

//4:-Unnamed function with parameter and with return type
let mul1= function(v,n){
    let t =v*n
    return t
}
console.log(mul1(40,70))

// Arrow function:- A function in which name of function is not given and it is written using arrow operator
/*Type:-
1:-Arrow function without parameter and without return type 
2:-Arrow function with parameter and without return type
3:-Arrow function without parameter and with return type
4:-Arrow function with parameter and with return type*/

//1:-Arrow function without parameter and without return type
let addA=()=>{

    let v=10
    let g= 20
    let kk= v+g
    console.log(kk)
    
}
addA()

//2:-Arrow function with parameter and without return type
  let divG=(m,n)=>{
    let y=m/n;
    console.log(y)

  }
  divG(67,87)

//3:-Arrow function without parameter and with return type
  let subG=()=>{
    let a=90   
    let n=50
    let j=a-n
    return j 
}    
console.log(subG())

//4:-Arrow function with parameter and with return type
let mulG=(a,b)=>{
    let c=a*b
    return c
}
console.log(mulG(40,70))


//callBack Function:- A function which is passed as an argument to another function is called callback function

// function great(name){
//     console.log(name)
// }
// great('Hello Javascript')

// function work(){
//     console.log('I am working')
// }

// work()

//Example of callback function
function great1(name,callback){
    console.log(name)
    callback()
}


function callback(){
    console.log('Javascript')
}

great1('I am not working', callback)
