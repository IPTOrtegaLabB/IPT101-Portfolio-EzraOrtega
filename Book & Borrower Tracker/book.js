export const book = {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    status: "Borrowed",

    getBookInfo() {
        return `${this.title} by ${this.author} (${this.year}) - ${this.status}`;
    }
};