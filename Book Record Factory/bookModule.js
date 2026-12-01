export const book1 = {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    getBookLabel() {
        return `${this.title} by ${this.author} (${this.year})`;
    },
};
export const book2 = {
    title: "The Name of the Rose",
    author: "Umberto Eco",
    year: 1980,
    getBookLabel() {
        return `${this.title} by ${this.author} (${this.year})`;
    },
};
export const book3 = {
    title: "Little Women",
    author: "Louisa May Alcott",
    year: 1868,
    getBookLabel() {
        return `${this.title} by ${this.author} (${this.year})`;
    },
};

export function printSummary(book, status) {
  return `${book.getBookLabel()} - ${status}`;
}