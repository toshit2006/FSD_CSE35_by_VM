const student1={
 name: "Sam"
};
const student2={
 name: "raman"
};
function introduce(city) {
  console.log(`The name is ${this.name} and the city is ${city}`);
}

introduce.call(student1,"New York");  
introduce.call(student2,"Los Angeles");


/***************************************************************  */ 

const Name={
 name: "John Doe"
};
function details(age, city) {
  console.log(`The name is ${this.name}, age is ${age} and the city is ${city}`);
}
details.call(Name, 25, "New York");