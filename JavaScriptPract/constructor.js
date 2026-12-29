//constructor:- constructor is special type of method
class Studen1{
    constructor(sid, sname, sgrade){
        this.sidn = sid
        this.snamen = sname
        this.sgraden = sgrade
    }
    dispaly1(){
        console.log(this.sidn, this.snamen, this.sgraden)
    }
}
//constructor inviked or called implicitly or automatically, when object is created
let student3 = new Studen1(400,'diksha','srivastava')
student3.dispaly1()