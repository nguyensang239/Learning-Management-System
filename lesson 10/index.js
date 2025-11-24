console.log('bài 1')
function phuongtrinhbacnhat(x){
    
    const A=3;
    const B=4;
return A * x + B;
}
console.log("phuongtrinhbacnhat(5)",phuongtrinhbacnhat(5));
// cách 2 
const phuongtrinhbacnhatArrowunc = (x)=> {
    const A=3;
    const B=4;
    return A*x + B;
}
console.log('phuongtrinhbacnhatArrowunc(5)',phuongtrinhbacnhatArrowunc(5));
// bài 2
console.log('bài 2')
function chuhinhchunhat(width,length){
   
    return (width+length)*2
}
 console.log("🚀 ~ chuhinhchunhat ~ chuhinhchunhat:", chuhinhchunhat(10,15));
 //bài 3
 console.log('bài 3')
 function dientichhinhtron(radius){
    
    return (Math.PI*Math.pow(radius,2)).toFixed(2);
 }
 console.log("🚀 ~ dientichhinhtron ~ dientichhinhtron:", dientichhinhtron(5))

//bài 4
console.log('bài 4')
function kiemtrasonguyento(n){
    if(n<=1){
        return false;
    }
   let cout = 0 ;
    for(let i = 1 ; i < n; i++){
        if(n % 1 == 0){
            return false;
            cout++ ;
        }
    }
    if (cout >1 ){
        return false ;
    } 
return true ;
}
 console.log("🚀 ~ kiemtrasonguyento ~ kiemtrasonguyento:", kiemtrasonguyento(4));
// bài 5 
console.log('bài 5')
function tinhtong(...rest){
    let sum = 0 ;
    for(let i = 0 ; i< rest.length; i++){
        sum += rest[i];
    }
    return sum;
}
console.log('tinhtong',tinhtong(1,2,3,4));
//bài 6
console.log('bài 6')
function tnhtonggiuahaiso(start,end){
   
    let sum = 0 ;
    if(start >=end){
        return console.log('số bắt đầu không được lớn hơn số kết thúc');
    }
    for(let i= start ; i<= end ; i++){
        sum += i ;

    }
    return sum ;
}
 console.log("🚀 ~ tnhtonggiuahaiso ~ tnhtonggiuahaiso:", tnhtonggiuahaiso(2,5))
 //bài 7
 console.log('bài7')
 function kiemtrachuoidoixung(str){
    
    for(let i = 0 ; i<str.length; i++){
        const lastIndex = str.length -1
        const left = str[i];
        console.log("🚀 ~ kiemtrachuoidoixung ~ left:", left)
        const right = str[str.length-i];
        console.log("🚀 ~ kiemtrachuoidoixung ~ right:", right)
       
    }
    
 }
 console.log("🚀 ~ kiemtrachuoidoixung ~ kiemtrachuoidoixung:", kiemtrachuoidoixung('madam'))
//bài 8
console.log('bài 8')
function kiemtrasochan(arrayNums){
    for (let i =0 ; i<arrayNums.length;i++){
        if(arrayNums[i]%2!==0){
            console.log('đây không phải là 1 số chẵn')
            return false;
        }
    }
console.log('đây là một số chẵn')
return true;
}
console.log('kiemtrasochan',kiemtrasochan(2))
//bài 9
console.log('bài9')
function sumPositive(arr) {
  return arr.reduce((sum, num) => num > 0 ? sum + num : sum, 0);
}

console.log(sumPositive([3, -1, 4, -2, 5])); 
//bài 10 
console.log('bài 10')
function maxNumber(...numbers) {
  return Math.max(...numbers);
}

console.log(maxNumber(1, 3, 7, 0, -2)); 
//bài 11
console.log('bài 11')
function sortAscending(arr) {
  return arr.sort((a, b) => a - b);
}

console.log(sortAscending([12, 33, 45, 7, 89])); 

//bài 12
console.log('bài12')
function findKthLargest(arr, k) {
  
  let uniqueArr = [...new Set(arr)];
  
  uniqueArr.sort((a, b) => b - a);
  
  return uniqueArr[k - 1];
}

console.log(findKthLargest([2, 5, 2, 7, 9, 10], 3)); 
//bài 13
console.log('bài 13')
function mostFrequentNumber(arr) {
  let count = {}; 
  let maxCount = 0;
  let result = arr[0];

  for (let num of arr) {
    count[num] = (count[num] || 0) + 1;

    
    if (
      count[num] > maxCount ||
      (count[num] === maxCount && num > result)
    ) {
      maxCount = count[num];
      result = num;
    }
  }

  return result;
}
console.log(mostFrequentNumber([1, 2, 2, 3, 3, 3, 2])); 
console.log('bài 14')
function splitWords(str) {
  return str.split(" ");
}

const result = splitWords("This is a test");
console.log(result); 
console.log('bài 15')
const data = { a: 1, b: 'hello', c: 3, d: 'world' };

let sum = 0;
for (let key in data) {
  if (typeof data[key] === 'number') {
    sum += data[key];
  }
}

console.log(sum);


       
