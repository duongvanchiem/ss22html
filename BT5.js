let bookTitle = prompt("Enter the book title:");
let publishYearInput = prompt("Enter the publish year:");
let currentYearInput = prompt("Enter the current year:");
let publishYear = Number(publishYearInput);
let currentYear = Number(currentYearInput);
let bookAge = currentYear - publishYear;
console.log("Book: " + bookTitle);
console.log("Publish year: " + publishYear);
console.log("Book age: " + bookAge + " years");
