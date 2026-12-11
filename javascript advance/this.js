//this keyword is used to refer to the current object in which the code is being executed.
//It allows access to the properties and methods of that object.
const student={
 name: "John Doe",
 age: 20,
 showname(){
  console.log(this.name);
  console.log(this.age);
 }
};
student.showname();
student.name="Samuel";
student.age=25;
student.showname();
console.log(this); // couln not access the properties of the student object because this refers to the global object in this context. 

const person={
 name: "Alice",
}
let p=student.greet.bind(person);
console.log(p()); 