class Student{
    constructor(name,age){
        this.name=name
        this.age=age
    }
    detail1(){
        console.log("The student name is " + this.name)
    }
    detail2(){
        console.log("The student age is " + this.age)
    }
}
const student1=new Student("Aiswarya",29)
const student2=new Student("Aswathy", 30)
student1.detail1()
student1.detail2()
student2.detail1()
student2.detail2()