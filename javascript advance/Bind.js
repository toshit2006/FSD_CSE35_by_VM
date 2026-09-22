const student={
    name:"Raman",
    city:"New York"
};
function show()
{
 console.log(this.name);
 console.log(this.city);
}
show();                       //undefined
const newfunction=show.bind(student);
newfunction();