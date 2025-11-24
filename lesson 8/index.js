let names = ["Alice", "Bob", "Charlie", "David", "Eve"];
let inserIndex = 2;
let newValum = "" ;
for(let i  = names.length-1; i>= inserIndex;i++){
    names[i+1]=names[i];
}
console.log(names);
