//Array declarion using Array literal form
let num1=[10,20,30,40]
console.log(num1)

//Array declaration Using array constructor
let num2= Array(1,2,3,4)
console.log(num2)

//Array constructor by using new keyword
let num3=new Array(20,40,60,80)
console.log(num3)
//Creating empty array
let num4= Array(3)
console.log(num4)
num4[0]=2
num4[1]=4
num4[2]=6
console.log(num4)

num4.push(10)
console.log(num4)

//String array creation
let flowers=[]
flowers.push("rose")
flowers.push("jasmine")
flowers.push("abc")
flowers.push("xyz")
console.log(flowers)

//Filter Function
let numbers=[1,2,3,4,5]
let filtered = numbers.filter(n => n>3)
console.log(filtered)

//Ascending/Decending sorting in Array using sort function

//Ascending order - Number Array
let numberArray1=[3,6,1,8,4]
numberArray1.sort((a,b) => a-b)//a-b is compare function
console.log(numberArray1)

//Decending order - Number Array
let numberArray2=[30,40,20,60,10]
numberArray2.sort((a,b) => b-a)
console.log(numberArray2)

//Ascending order - String Array
let stringArray=["banana", "apple", "mango", "anu"]
stringArray.sort()
console.log(stringArray)

//Descending order - String Array
stringArray.sort().reverse()
console.log(stringArray)