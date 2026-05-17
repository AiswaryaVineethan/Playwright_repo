const student = {
    name:"Aiswarya",
    rollnumber:1, 
    detail:function(){
        console.log("This is student detail")
    }
}
student.detail()
console.log(student.name+" "+student.rollnumber)

const employe={
    EmpID:100,
    EmpName:"Thrilok",
    empDetail:function(){
        console.log("The employe name is "+this.EmpName)
    }
}
employe.empDetail()

//After ES6 short hand method
const people={
    name:"Asha",
    details(){
        console.log("The employe name is "+ this.name)
    }
}
people.details()