"use strict";
class TypeScriptClassSample {
    name;
    constructor(name) {
        this.name = name;
    }
    greet() {
        return "Hello" + this.name;
    }
}
const obj = new TypeScriptClassSample("Greetings");
const result = obj.greet();
console.log(result);
