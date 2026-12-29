//oops:-
/**
 * create a object using new keyword
 * class
 * method
 * constructor
 * methodoverloading, inheritence, methodOverriding, encapsulation, abstraction
 */

//class:- class is blueprint or template
//method:- method is used to perform operation


class Student{
    setDetails(sid,sname,sgrade){
        this.sidn = sid 
       this.snamen = sname   
        this.sgraden = sgrade
    }
    display(){
        console.log(this.sidn, this.snamen, this.sgraden)
    }
}
//object creation syntax
//varaible=new classname()
//this keyword is used to get the current class object
let stud1=new Student()
stud1.setDetails(100 ,'Diksha','A')
stud1.display()

let stud2=new Student()
stud1.setDetails(200 ,'Shipra','A++')
stud1.display()