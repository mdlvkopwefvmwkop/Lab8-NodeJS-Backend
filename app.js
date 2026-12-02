const express = require("express");
const app = express();
const f = require("./function");

app.get("/books", f.getBooks);
app.get("/books/:id", f.getBook);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});