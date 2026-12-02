const books = require("./name");

function getBooks(req, res) {
  res.json(books);
}

function getBook(req, res) {
  const book = books.find(b => b.id == req.params.id);
  res.json(book);
}

module.exports = { getBooks, getBook };