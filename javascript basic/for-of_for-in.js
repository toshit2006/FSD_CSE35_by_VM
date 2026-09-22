//for of
let fruits=["apple","banana","mango","grapes"];
for(const fruit of fruits){
    console.log(fruit);  
}
//for in
let student={
    name:"sam",
    age:20,
    city:"delhi"
};
for(let key in student){
    console.log(key+": "+student[key]);
}