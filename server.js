const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    { id: 1, title: "Book One", author: "Author One" },
    { id: 2, title: "Book Two", author: "Author Two" }
];

// GET all books
app.get('/books', (req, res) => res.json(books));

// GET book by id
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(!book) return res.status(404).send('Book not found');
    res.json(book);
});

// POST new book
app.post('/books', (req, res) => {
    const newBook = { id: books.length + 1, title: req.body.title, author: req.body.author };
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT update book
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(!book) return res.status(404).send('Book not found');
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    res.json(book);
});

// DELETE book
app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === parseInt(req.params.id));
    if(index === -1) return res.status(404).send('Book not found');
    const deletedBook = books.splice(index, 1);
    res.json(deletedBook[0]);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
