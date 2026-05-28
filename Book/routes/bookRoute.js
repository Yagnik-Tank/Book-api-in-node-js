const express = require("express");

const router = express.Router();
const { addBook,
    getBooks
 } = require("../controller/bookController");

router.post("/add", addBook);
router.get("/get", getBooks);

module.exports = router; 