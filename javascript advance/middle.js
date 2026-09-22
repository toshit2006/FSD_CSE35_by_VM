//middle level javascript.
//Scope

//global scope variable
college="abes";
function display()
{
 console.log(college);
}
display();
console.log(college+" printed");

//function scope.
function sum()
{
 let a=10,b=20;
 console.log(a+b);
}
sum();