//Array Destructuring
let marks=[10,20,30];
let [java,python,cpp]=marks;
console.log(java);
console.log(python);
console.log(cpp);

console.log("--------------------------------------");

//object Destructuring
let employee={
 id:101,
 name:"sam",
 salary:10000
};
let {id,name,salary}=employee;
console.log(id);
console.log(name);
console.log(salary);

console.log("--------------------------------------");

//spread operator(...)
let arr1=[1,2,3];
let arr2=[...arr1,4,5,6];
console.log(arr2);

console.log("--------------------------------------");

let obj1=
{
 id:101,
 name:"sam"
};
let obj2=
{
 ...obj1,
 salary:10000
};
console.log(obj2);
