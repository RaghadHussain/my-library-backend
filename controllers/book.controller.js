const Book = require('../models/Book')

async function createNewBook(req, res) {
    try {
        const { title, author, pages } = req.body
        const newBook = await Book.create({
            title,
            author,
            pages,
            owner: req.user._id
        })
        res.status(201).json(newBook)
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
}


async function getOwnerBooks(req, res) {
    try {
        const books = await Book.find({ owner: req.user._id }).sort({ createdAt: -1 })
        res.status(200).json(books)
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
}

async function getBookById(req, res) {
    try {
        const book = await Book.findById(req.params.id)

        if (!book) {
            return res.status(404).json({ message: 'Book not Found' })
        }
        if (book.owner.toString() !== req.user._id) {
            return res.status(403).json({ message: 'Not Allowed to View' })
        }
        res.status(200).json(book)
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
}

async function updateBookInfo(req, res) {
    try {
        const { title, author, pages } = req.body
        const updatedBook = await Book.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { title, author, pages },
            { new: true, runValidators: true })

        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not Found' })
        }
        if (updatedBook.owner.toString() !== req.user._id) {
            return res.status(403).json({ message: 'Not Allowed to View' })
        }
        res.status(200).json(updatedBook)
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
}

async function deleteBook(req, res) {
    try {
        const deletedBook = await Book.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        })

        if (!deletedBook) return res.status(404).json({ message: 'Cannot Delete Book' })

        res.status(200).json(deletedBook)
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
}

module.exports = {
    createNewBook,
    getOwnerBooks,
    getBookById,
    updateBookInfo,
    deleteBook
};
