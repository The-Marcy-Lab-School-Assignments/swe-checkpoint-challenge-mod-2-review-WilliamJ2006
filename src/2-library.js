// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }


}

class Library {
    #books = [];

    #checkedOut = [];

    constructor(name) {
        this.name = name;
    }

    get books() {
        return this.#books;
    }

    get checkedOut() {
        return this.#checkedOut;
    }

    addBook(book) {
        this.#books.push(book);
    }

    checkoutBook(title) {
        const book = this.#books.find(book => book.title === title);
        if(book){
            book.isAvailable = false;
            this.#checkedOut.push(book);
            this.#books.splice(this.#books.indexOf(book), 1);
        }
        return Boolean(book);
    }

    returnBook(title) {
        const book = this.#checkedOut.find(book => book.title === title);
        if(book){
            book.isAvailable = true;
            this.#books.push(book);
            this.#checkedOut.splice(this.#checkedOut.indexOf(book), 1);
        }
        return Boolean(book);
    }
}

module.exports = { Book, Library };
