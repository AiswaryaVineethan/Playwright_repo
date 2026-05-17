class TypeScriptClassSample{//class declaration
    name:string
    constructor(name:string){
    this.name=name//this.name is global name
    }
    greet():string{//function
        return "Hello"+this.name
    }
}
const obj=new TypeScriptClassSample("Greetings")//constructor calling
const result=obj.greet()
console.log(result)