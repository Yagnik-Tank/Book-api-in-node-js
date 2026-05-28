const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

exports.connectDB = () => {
    try {
        mongoose.connect(process.env.MONGODB_URL)
        .then(()=> console.log("Database connected sucessfully..."))
        .catch(()=> console.log("Error connecting to database"));
    }catch (error){
        console.log("Error: ", error);
    }
};