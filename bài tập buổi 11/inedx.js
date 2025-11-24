console.log('bài 1')
let names = ["John", "Alice"];
names.push ('Tom');
console.log("🚀 ~ names:", names)
console.log('bài 2')
const input2 = [1,2,3,4];
const result = input2.map(item=> Math.pow(item, 2));
function binhphuong(item , index , arry){
    return Math.pow(item , 2 )
}
const result2_ex = input2.map(binhphuong);
console.log("🚀 ~ result2_ex:", result2_ex)

console.log('bài 3')
const input3 = [5,10,15,20,25];
const result3 = input3.filter(function(currenValue){
if (currenValue%2===0){
    return currenValue;
}
})
console.log("🚀 ~ result3:", result3)
console.log('bài 4')
const input4 = [{ name: 'John', score: 7 }, { name: 'Alice', score: 9 }, { name: 'Tom', score: 8 }];
const result4 = input4.find(function(student){
    if (student.score >=8){
        return student ;
    }
});
console.log("🚀 ~ result4:", result4)
console.log('bài5')
const input5 =[3, 5, 8, 12, 15]
const result5 = input5.findIndex(function(index){
    if (index >=10){
        return index ;
    }
})
console.log("🚀 ~ result5:", result5)
console.log('bài 6')
const input6 = ['a', 'b', 'c', 'd', 'e']

input6.splice(3,0,'f');
console.log("🚀 ~ input6:", input6)







