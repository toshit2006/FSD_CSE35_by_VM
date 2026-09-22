//TryCatch
try 
{
    let a=10;
    console.log(a);
    console.log(b);
    
} 
catch(error) 
{
    console.log("An error occurred:");
    console.log(error.message);
}
finally
{
    console.log("Execution completed.");
}

//custom error
function checkAge(age)
{
    if(age<18)
    {
        throw new Error("not eligible");
    }
    console.log("eligible");
}