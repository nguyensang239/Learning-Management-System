let arrNumber = [1,2,3,4,5,6,7,8,9,10];
let newArr = arrNumber.map(function(element, index){
     return element * 2 ;
});
console.log("🚀 ~ newArr:", newArr)
///fillter : lọc ra các phần tử dựa theo điều kiện
const evenNumber = arrNumber.filter(function(element){
    return element % 2===0
});
console.log("🚀 ~ evenNumber:", evenNumber)
////find(): tìm kiếm : trả về phân tử Đầu Tiên dựa theo điêìu kiện
const result = arrNumber.find(function(element){
    return element >5 ;
});
console.log("🚀 ~ result:", result)

 ///findindex ():trả về chỉ số index tính từ 0.
 const result1 = arrNumber.findIndex(function(element){
    return element >5 ;
});
console.log("🚀 ~ result1:", result1)
////splice:
//truyền 1 tham số
// console.log("mảng ban đầu ",arrNumber);

// arrNumber.splice(2)
// console.log("🚀 ~ arrNumber:", arrNumber)
// truyền 2 tham số

// console.log("mảng ban đầu ",arrNumber);

// arrNumber.splice(2,4)
// console.log("🚀 ~ arrNumber:", arrNumber);
///truyền 3 tham số
console.log("mảng ban đầu ",arrNumber);
arrNumber.splice(2 ,2,20,30,40);
console.log("🚀 ~ arrNumber:", arrNumber)
///
const obj = {
    name : "sang" ,
    age: 6,
    address : "hà nội",
};
const listKey = Object.keys(obj);
console.log("🚀 ~ listKey:", listKey)

const valumKey= Object.values(obj);
console.log("🚀 ~ valumKey:", valumKey)
/// object.assign: gộp
const obj1 = { a: 1 };
const obj2 = { b: 2 };
const mergedObj = Object.assign({}, obj1, obj2);
console.log(mergedObj); // Output: { a: 1, b: 2 }

