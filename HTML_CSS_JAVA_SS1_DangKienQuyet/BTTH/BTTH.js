let bookName = prompt("Mời bạn nhập tên sách:").trim().toLocaleUpperCase();
let bookAuthor = prompt("Mời bạn nhập tên tác giả:").toLocaleUpperCase();
let bookYear = prompt("Mời bạn nhập năm sản xuất");
let bookPrice = prompt("Mời bạn nhập giá tiền");
let bookNumber = prompt("Mời bạn nhập số lượng");

let bookId = bookAuthor.trim().slice(0, 3) + bookYear + "-" + (Math.floor(Math.random() * 1000) + 1);

let bookAge = new Date().getFullYear() - bookYear;

let total = bookPrice * bookNumber;

let floor = ("Kệ số " + (Math.floor(Math.random() * 10) + 1));

console.log("--- PHIẾU NHẬP KHO ---")
console.log("Mã sách", bookId);
console.log("Tên sách", bookName);
console.log("Tác giả", bookAuthor);
console.log("Năm sản xuất", bookYear);
console.log("Tuổi sách", bookAge);
console.log("Tổng giá trị " + " " + bookPrice + " " + " VNĐ");
console.log("Ngăn kệ gợi ý:", floor);