const Book = require("../model/bookModel");

exports.addBook = async (req, res) => {

    const { title, author, price, stock} = req.body;
    try{
        if(!title || !author || !price || !stock){
            return res.status(403).json({message: "All fields are required"});
        }
        const book = await Book.create({ title, author, price, stock });
        res.json({message: "Book added successfully", book});
    }catch(error){
        console.error("Error: ",error);
        return res.status(500).json({message: "Error while adding book"});
    }
};

exports.getBooks = async (req, res) => {
        const allBooks = await Book.find();
        return res.status(201).json({ allBooks});
};

