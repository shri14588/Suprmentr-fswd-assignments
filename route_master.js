const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    { id: 1, title: "The Great Gatsby", authorId: 1, genre: "Fiction", year: 1925 },
    { id: 2, title: "To Kill a Mockingbird", authorId: 2, genre: "Fiction", year: 1960 },
    { id: 3, title: "1984", authorId: 3, genre: "Dystopian", year: 1949 },
    { id: 4, title: "Animal Farm", authorId: 3, genre: "Satire", year: 1945 },
    { id: 5, title: "Brave New World", authorId: 4, genre: "Dystopian", year: 1932 }
];

let authors = [
    { id: 1, name: "F. Scott Fitzgerald", country: "USA", birthYear: 1896 },
    { id: 2, name: "Harper Lee", country: "USA", birthYear: 1926 },
    { id: 3, name: "George Orwell", country: "UK", birthYear: 1903 },
    { id: 4, name: "Aldous Huxley", country: "UK", birthYear: 1894 }
];

let nextBookId = 6;
let nextAuthorId = 5;

app.get("/api/books", (req, res) => {
    const { genre, year } = req.query;
    let result = [...books];
    if (genre) result = result.filter(b => b.genre.toLowerCase() === genre.toLowerCase());
    if (year) result = result.filter(b => b.year === parseInt(year));
    res.json({ count: result.length, books: result });
});

app.get("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ error: "Book not found" });
    const author = authors.find(a => a.id === book.authorId);
    res.json({ ...book, author: author || null });
});

app.post("/api/books", (req, res) => {
    const { title, authorId, genre, year } = req.body;
    if (!title || !authorId) return res.status(400).json({ error: "Title and authorId are required" });
    const newBook = { id: nextBookId++, title, authorId, genre: genre || "Unknown", year: year || null };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ error: "Book not found" });
    const { title, authorId, genre, year } = req.body;
    if (title) book.title = title;
    if (authorId) book.authorId = authorId;
    if (genre) book.genre = genre;
    if (year) book.year = year;
    res.json(book);
});

app.delete("/api/books/:id", (req, res) => {
    const index = books.findIndex(b => b.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Book not found" });
    const deleted = books.splice(index, 1);
    res.json({ message: "Book deleted", book: deleted[0] });
});

app.get("/api/authors", (req, res) => {
    const result = authors.map(a => ({
        ...a,
        books: books.filter(b => b.authorId === a.id).map(b => b.title)
    }));
    res.json({ count: result.length, authors: result });
});

app.get("/api/authors/:id", (req, res) => {
    const author = authors.find(a => a.id === parseInt(req.params.id));
    if (!author) return res.status(404).json({ error: "Author not found" });
    const authorBooks = books.filter(b => b.authorId === author.id);
    res.json({ ...author, books: authorBooks });
});

app.post("/api/authors", (req, res) => {
    const { name, country, birthYear } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });
    const newAuthor = { id: nextAuthorId++, name, country: country || "Unknown", birthYear: birthYear || null };
    authors.push(newAuthor);
    res.status(201).json(newAuthor);
});

app.put("/api/authors/:id", (req, res) => {
    const author = authors.find(a => a.id === parseInt(req.params.id));
    if (!author) return res.status(404).json({ error: "Author not found" });
    const { name, country, birthYear } = req.body;
    if (name) author.name = name;
    if (country) author.country = country;
    if (birthYear) author.birthYear = birthYear;
    res.json(author);
});

app.delete("/api/authors/:id", (req, res) => {
    const index = authors.findIndex(a => a.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Author not found" });
    const deleted = authors.splice(index, 1);
    books = books.filter(b => b.authorId !== deleted[0].id);
    res.json({ message: "Author and associated books deleted", author: deleted[0] });
});

app.get("/api/books/:id/author", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ error: "Book not found" });
    const author = authors.find(a => a.id === book.authorId);
    if (!author) return res.status(404).json({ error: "Author not found" });
    res.json(author);
});

app.listen(PORT, () => {
    console.log(`Bookstore API running at http://localhost:${PORT}`);
    console.log("Routes:");
    console.log("  GET/POST       /api/books");
    console.log("  GET/PUT/DELETE  /api/books/:id");
    console.log("  GET            /api/books/:id/author");
    console.log("  GET/POST       /api/authors");
    console.log("  GET/PUT/DELETE  /api/authors/:id");
});
