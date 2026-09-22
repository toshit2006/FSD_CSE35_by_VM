//some() and every().
let marks=[80,90,75,95];
//some check whetehr at least one element satisfy the condition.
let lowmarks=marks.some(mark=>mark<40);
console.log(lowmarks); 
let highmarks=marks.every(mark=>mark>=40);
console.log(highmarks);