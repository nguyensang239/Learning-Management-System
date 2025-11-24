const names = ["Alice","Bob","Chalie","David","Eva"];
const firstPeople = names[0];
console.log("🚀 ~ firstPeople:", firstPeople)
const n = names.length;
const lastPeople = names [n-1];
console.log("🚀 ~ lastPeople:", lastPeople)
// bài 2
const names2 = ["John", "Jane", "Jim", "Jake"]
names2[1] = "Mary";
console.log("🚀 ~ names2:", names2)
// bài 3
const names3 = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
for ( let index = 0 ; index < names3.length ; index++ ){
    console.log(`phần tử thứ ${index}:${names3[index]}`);

}
// bài 5
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let index=0 ; index < numbers.length; index++){
    
    if(numbers[index] % 2 !== 0){
console.log("🚀 ~ numbers:", numbers[index]);
    }
}
//bài 6
const names6= ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

for(let index = 0 ; index<names6.length ; index ++){
const item= names6[index];

if(item==="David"){
    console.log("🚀 ~ item:", item)

    }

}
// bài 7
const  numbers7 = [1, 2, 3, 4, 2, 1, 3, 2, 4, 2];
const targetCounting = 2;
let soLanXuatHien = 0;

for (let index = 0 ; index < numbers7.length;index++){
 const item = numbers7[index];
    if (item ===targetCounting){

soLanXuatHien +=1;
    console.log("🚀 ~ soLanXuatHien:", soLanXuatHien)
    }
    
}

//bài 8 
const numbers8= [5, 2, 9, 3, 7, 11, 8];
let max = 0 ;
for(let index = 0 ; index<numbers8.length;index++){
    const item = numbers8[index];
        console.log("🚀 ~ item:", item)
        if (item < max ){

            max = item;
        }
        

    }
    //bài 9
    const array = [1, 2, 3, 4, 5];
   let result = [];

   for(let index = array.length-1 ; index>=0;index--){
    const item = array[index];
    console.log("🚀 ~ item:", item)
    result[result.length]=item;

   
   }
   console.log("🚀 ~ result:", result)
//    bài 10
const duplicatesArray = [1, 2, 2, 3, 4, 4, 5];
let result1 = [];
for ( index = 0; index < duplicatesArray.length ; index ++) {
    let existItem = false ;
    const item = duplicatesArray[index]
    for ( let j = 0 ; j < result1.length;j++){
       if (result1[j] === item) {
            existItem=true;
            break;
        }
}
if(existItem){
    continue;
}
else {
    result1[result1.length ]= item;
    
}
}
console.log("🚀 ~ result1:", result1)
//bài 11
const numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;

for (let i = 0; i < numbers1.length; i++) {
  sum += numbers1[i];
}

console.log("result:", sum); 




   





