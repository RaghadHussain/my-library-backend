const router = require("express").Router()
const bookController = require('../controllers/book.controller');
const verifyToken = require("../middleware/verifyToken");

router.post('/',verifyToken, bookController.createNewBook)

router.get('/', verifyToken, bookController.getOwnerBooks)

router.get('/:id', verifyToken, bookController.getBookById)

router.put('/:id', verifyToken, bookController.updateBookInfo)

router.delete('/:id', verifyToken, bookController.deleteBook)

module.exports = router;
