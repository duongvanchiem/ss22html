let oldBooks = Number(prompt("Enter the number of old books:"));
let newBooks = Number(prompt("Enter the number of newly added books:"));

let totalBooks = 0;

if (isNaN(oldBooks) || isNaN(newBooks)) {
    alert("Invalid input! Please enter numbers only.");
} else if (oldBooks < 0 || newBooks < 0) {
    alert("The number of books cannot be negative.");
} else {
    totalBooks = oldBooks + newBooks;
    alert("The current total number of books is: " + totalBooks);
}
