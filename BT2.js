let totalBooks = parseInt(prompt("Enter total books in the library:"));
let result;
if (totalBooks <= 0 || isNaN(totalBooks)) {
    result = "Invalid number of books";
} else if (totalBooks < 10) {
    result = "The library contains a small collection of books";
} else if (totalBooks <= 20) {
    result = "The library has an adequate number of books";
} else {
    result = "The library has a large collection of books";
}
alert(
    "The library currently has " + totalBooks + " books.\n" +result
);
