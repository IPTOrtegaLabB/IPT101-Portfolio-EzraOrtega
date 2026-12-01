function createBookProfile(title, author, year, status) {
  return {
    title: title,
    author: author,
    year: year,
    status: status,
  };
}

const myBook1 = createBookProfile("Pride and Prejudice", "Jane Austen", 1813, "Available");
const myBook2 = createBookProfile("The Name of the Rose", "Umberto Eco", 1980, "Borrowed");
const myBook3 = createBookProfile("Little Women", "Louisa May Alcott", 1868, "Available");

console.log(myBook1);
console.log(myBook2);
console.log(myBook3);