import { book1, book2, book3, printSummary } from "./bookModule.js";

const output = `Book Record Factory

Title: ${book1.title} | Author: ${book1.author} | Year: ${book1.year}
Title: ${book2.title} | Author: ${book2.author} | Year: ${book2.year}
Title: ${book3.title} | Author: ${book3.author} | Year: ${book3.year}

${printSummary(book1, "available")}
${printSummary(book2, "borrowed")}
${printSummary(book3, "available")}`;

console.log(output);