function greet():void{
    console.log("Hello World")
}
greet()


function addition(a:number,b:number):void{
    console.log(a+b)
}
addition(2,3)

function subtraction(x:number,y:number):number{
    return x-y
}
console.log(subtraction(10,3))

//never type
function throwError(message:string):never{
    throw new Error(message)
}
throwError("Something went wrong")