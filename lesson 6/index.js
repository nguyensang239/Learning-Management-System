//bài 1 tính diện tích và chu vi hình chữ nhật
//Input : length=> chiều dài , width : chiều rộng 
//output : area => diện tích , perimeter
console.log('bài tập 1')
let length = 10;
let width = 5;
let area = length * width;
console.log("🚀 ~ area:", area)
let perimeter = (length + width) * 2;
console.log("🚀 ~ perimeter:", perimeter)
//Bài 2 . 
//input: số giây người dùng nhập vào 
console.log("bài tập 2")
const giayNhapVao = 12345;
const gio = (giayNhapVao - giayNhapVao % 3600) / 3600;
console.log("🚀 ~ gio:", gio)
const phut = ((giayNhapVao % 3600) - (giayNhapVao % 3600) % 60) / 60;
console.log("🚀 ~ phut:", phut)
const giay = giayNhapVao - phut * 60 - gio * 3600;
console.log("🚀 ~ giay:", giay)
console.log(gio+'h'+' '+phut+'m'+' '+giay+'s')
console.log(`${gio}h ${phut}m ${giay}s`)
//output : giờ . phút , giây .
//bài 3 
//input: coSo, luyThua
console.log('bài tập 3')
const coSo = 5 ;
const luyThua = 2 ;
const ketQuaLuyThua = Math.pow(coSo,luyThua);
console.log("🚀 ~ ketQuaLuyThua:", ketQuaLuyThua)
const ketQuaLuyThua1 = coSo ** luyThua;
console.log("🚀 ~ ketQuaLuyThua1:", ketQuaLuyThua1)
//bài 4 trính trung bình 3 số bất kì
console.log('bài tập 4')
// Input : a, b ,c => 3 số bất kì
const a = 1 ;
const b = 2 ;
const c = 3 ;
const trungbinhcong = (a+b+c)/3
console.log("🚀 ~ trungbinhcong:", trungbinhcong)
//bài 5 tính khoảng cách
console.log('bài tập 5')
// a(x1;y1)
// b(x2;y2)
const x1 = 5;
const x2 = 2 ; 
const y1 = 8;
const y2 = 4 ;
const khoangcach = Math.sqrt(Math.pow(x2-x1,2) + Math.pow(y2-y1,2))
console.log("🚀 ~ khoangcach:", khoangcach)

// Math.pow : tính lũy thừa
// Math.sqrt : tính căn bậc 2
// bài 6 
console.log('bài tập 6')
const d = 5 ;
const e = 4 ;
const f = 3 ;
const Max = d>e || d>f;
console.log("🚀 ~ Max:", Max)
//bài 7
console.log('bài tập 7')
const chuoi1 = ('Who am I?')
const chuoi2 = ('Who am I?')
const sosanhchuoi = chuoi1 === chuoi2;
console.log("🚀 ~ sosanhchuoi:", sosanhchuoi)
// bài 8
console.log('bài số 8')
const soDuong = 6 ; 
const kiemtra = soDuong > 0 ; 
console.log("🚀 ~ kiemtra:", kiemtra)

//bài 9 
console.log('bài tập 9')
const namNhapVao = 2025;
const kiemTranamNhuan =( namNhapVao % 400 === 0 ) || (namNhapVao % 4 === 0 ) && (namNhapVao % 100 !== 0)
console.log("🚀 ~ kiemTranamNhuan:", kiemTranamNhuan)
//bai 10 
console.log('bài tập 10')
const gioThuNhat = 12;
const phutThuNhat = 50 ; 


const gioThuHai = 13 ; 
const phutThuHai = 45 ;


const kiemtragiolonhon = gioThuNhat > gioThuHai ? true :gioThuNhat == gioThuHai &&  phutThuNhat > phutThuHai ? true :false ;
console.log("🚀 ~ kiemtragiolonhon:", kiemtragiolonhon)
