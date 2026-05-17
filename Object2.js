let employe={
    firstname:"Aiswarya",
    lastname:"Vineethan",
    age:29,
    fullname:function(){
        return this.firstname + " " + this.lastname
    }
} 
/*console.log("Firstname: " + employe.firstname)
console.log("Lastname: " + employe.lastname)
console.log(employe.fullname())

//bracket notation
console.log("Lastname:",employe["lastname"] )

//Adding new property
employe.gender="Female"
console.log("Gender is",employe.gender)

//Removing a property
delete employe.gender
console.log("Gender is",employe.gender)*/

//Loop through all properties of an object
for(let key in employe){
    if (typeof employe[key]==="function"){
        console.log(key + ":",employe[key]())
    }
    else{
        console.log(key + ":",employe[key])
    }
}