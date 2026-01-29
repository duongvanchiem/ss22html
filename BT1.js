let bookName = prompt("Enter book name:");
let author = prompt("Enter author name:");
let publishYear = Number(prompt("Enter publish year:"));
let currentYear = new Date().getFullYear();
let message = "";
if (isNaN(publishYear)) {
    message = "Invalid publish year!";
} else if (publishYear > currentYear) {
    message = "Publish year is greater than the current year!";
} else if (publishYear === currentYear) {
    message = "This is a new book!";
} else if (publishYear >= currentYear - 3) {
    message = "This book is relatively new";
} else {
    message = "This book is old";
}