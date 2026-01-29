let bookName = prompt("mời bạn nhập tên sách").trim().toUpperCase();

let bookAuthor = prompt("mời bạn nhập tên tác giả").toUpperCase();

let year = prompt("nhập năm xuất bản");

let bookId= bookAuthor.trim().slice(0,3) + year + "-" + (Math.floor(Math.random()*1000) +1);
console.log("bookId",bookId);

let price = prompt("Nhập giá tiền 1 cuốn sách");
let quantity = prompt("số lượng nhập kho");

let bookYear = new Date().getFullYear - year;
console.log("Sách đã được xuất bản số năm là:",bookYear);
let total=quantity*price;
console.log(`Tổng giá trị nhập kho: ${total}`);