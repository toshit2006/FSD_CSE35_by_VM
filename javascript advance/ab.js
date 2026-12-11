function show()
{
 console.log(this===any);
}
show();      //print false because this refers to the global object in this context.
node.show(); //print true because this refers to the node object in this context.