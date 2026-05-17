class Person{
    age=25
    get location() {//getter method
        return "India"
    }
    constructor (firstname,lastname){
        this.firstname=firstname
        this.lastname=lastname
    }
    fullname(){
        console.log(this.firstname + " " + this.lastname)
    }
}
let person = new Person()
console.log(person.age)
console.log(person.location)
person=new Person("Aiswarya","Vineethan")
person.fullname()
let person2 = new Person("Aswathy","Vijayan")
person2.fullname()
