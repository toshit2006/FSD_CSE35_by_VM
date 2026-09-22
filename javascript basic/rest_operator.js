//rest operator(...)
function sum(...numbers) 
{
 let total=0;
 for(const num of numbers)
 {
     total+=num;
 }
 return total;
}  
console.log(sum(10,20,30,78,39,89));
