let bookName = prompt("Nhập tên sách:");
let bookAuthor = prompt("Nhập số thứ tự của sách:");

let bookId = "lIB" + "-" + bookName.trim().toLocaleUpperCase() + "-" + bookAuthor ;

console.log("Tên sách: ",bookName);
console.log("Mã sách: ",bookId);