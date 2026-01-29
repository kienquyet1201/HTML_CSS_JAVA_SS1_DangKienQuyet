let bookName = prompt("Mời bạn nhập tên sách");
let bookYear = Number(prompt("Mời bạn nhập năm sản xuất"));

let bookAge = new Date().getFullYear() - bookYear;

console.log("Sách: ",bookName);
console.log("Năm sản xuất: ",bookYear);
console.log("Tuổi sách: ",bookAge);