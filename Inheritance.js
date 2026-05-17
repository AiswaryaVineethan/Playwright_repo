class Animal{
    constructor(name){
        this.name=name
    }
    sound(){
        console.log(this.name + " " + "makes a sound")
    }
}

class Dog extends Animal{
    constructor(name,breed){
        super(name)
        this.breed=breed
    }
    breedType(){
        console.log(this.name +" " +"named" +" " + this.breed + "barks")
    }

}
let dog = new Dog("Broose", "GermanS.")
dog.sound()
dog.breedType()