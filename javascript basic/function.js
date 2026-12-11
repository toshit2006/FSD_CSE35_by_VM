function display(result){
 console.log(result);
}

function cal(a,b,callback){
    callback(a+b);
}
cal(10,20,display);

function one() {
    let user="John";
    console.log(this.user);
    console.log(this); //this refers to the global object in this context.
}
one();