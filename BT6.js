let originalBookName = prompt("Enter book name:");
let bookIndex = prompt("Enter book index number:");
let normalizedBookName = originalBookName.trim().toUpperCase();
let bookCode = "LIB- " + normalizedBookName + " - " + bookIndex;
console.log("Original book name: " + originalBookName);
console.log("Normalized book code: " + bookCode);
