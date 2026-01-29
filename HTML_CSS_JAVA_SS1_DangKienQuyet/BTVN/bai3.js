let oldBook = prompt("Mời bạn nhập số sách hiện có").trim().toLowerCase();
// console.log(oldBook);
let newBook = prompt("Mời bạn nhập số lượng sách mới nhập về").trim().toLowerCase();
// console.log(newBook);
// let quantity = Number(oldBook,newBook);
let total=Number(oldBook)+Number(newBook);
console.log(`tổng số sách là: ${total}`)