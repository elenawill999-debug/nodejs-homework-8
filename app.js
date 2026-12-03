import express from 'express';
import sequelize from './config/db.js';
import Book from './models/book.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Books API is running');
});

app.get('/books', async (req, res) => {
    try {
        const books = await Book.findAll();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/books', async (req, res) => {
    try {
        const { title, author, year } = req.body;

        const book = await Book.create({
            title,
            author,
            year
        });

        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.put('/books/:id', async (req, res) => {
    try {
        const [updated] = await Book.update(req.body, {
            where: { id: req.params.id },
            fields: ['title', 'author', 'year']
        });

        if (!updated) {
            return res.status(404).json({
                error: 'Book not found or unchanged'
            });
        }

        res.json({ message: 'Book updated successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.delete('/books/:id', async (req, res) => {
    try {
        const deleted = await Book.destroy({
            where: { id: req.params.id }
        });

        if (!deleted) {
            return res.status(404).json({
                error: 'Book not found'
            });
        }

        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

try {
    await sequelize.authenticate();
    console.log('Database connected successfully');

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
} catch (error) {
    console.error(error.message);
}