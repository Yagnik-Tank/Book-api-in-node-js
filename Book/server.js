const express = require("express");
const bookRoutes = require("../Book/routes/bookRoute");
const dotenv = require("dotenv");
const { connectDB } = require("../Book/db/db")


dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/book", bookRoutes);

connectDB();
app.listen (process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});