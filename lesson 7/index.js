//bài 1
console.log('bài 1')
let tong = 0;
for (let i = 0; i <= 100; i++) {
    tong = tong + i;
}
console.log("🚀 ~ tong:", tong);
//bài 2
console.log('bài 2')
for (let i = 0; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log('số chia hết cho 3 và 5 là :', i)
    }
}
// bài 3 
console.log('bài 3')
const soNguyen = 5;
let tichGiaiThua = 1
for (i = 1; i <= soNguyen; i++) {
    tichGiaiThua = tichGiaiThua * i;

}
console.log('giai thừa của 5 :', tichGiaiThua);
//bài 4
console.log('bài 4')
for (let j = 2; j <= 9; j++) {
    // console.log('bảng cửu chương',+j)
    for (let i = 1; i <= 10; i++) {
        // console.log(`${j}*${i}=`,j*i);
    }
}
//bài 5
console.log('bài 5')
let soNguyenDuong = 8;
let chuoiNhiPhan = '';
while (soNguyenDuong > 0) {
    const nhiPhan = soNguyenDuong % 2;
    if (nhiPhan == 1) {
        soNguyenDuong = (soNguyenDuong - 1) / 2;


    }
    else {
        soNguyenDuong = soNguyenDuong / 2;

    }
    chuoiNhiPhan = nhiPhan + chuoiNhiPhan;
    console.log("🚀 ~ chuoiNhiPhan:", chuoiNhiPhan)
}
//bài 6
console.log('bài 6')
let n = 3; 
let S = 0;

for (let i = 1; i <= n; i++) {
  S = Math.sqrt(i + S);
}

console.log("Kết quả S =", S);
//bài 7 
console.log('bài 7')
let n1 = 5; 
let S1 = Math.sqrt(n);

for (let i = n1 - 1; i >= 1; i--) {
  S = Math.sqrt(i + S1);
}

console.log("Kết quả =", S1);

