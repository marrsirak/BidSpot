const dotenv = require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyparser = require("body-parser");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");
const userRoute = require("./routes/userRoute");
const biddingRoute = require("./routes/biddingRoute");
const productRoute = require("./routes/productRoute");
const categoryRoute = require("./routes/categoryRoute");
const paymentRoute = require("./routes/paymentRoute");
const contactRoute = require("./routes/contactRoute");
const errorHandler = require("./middleware/errorMiddleWare");
const { startAuctionCheckJob } = require("./controllers/productController"); // Import your auction job

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
    express.urlencoded({
        extended: false,
    })
);
app.use(bodyparser.json());

// CORS setup
app.use(
    cors({
        origin: ["http://localhost:3000"],
        credentials: true,
    })
);

// Routes
app.use("/api/users", userRoute);
app.use("/api/category", categoryRoute);
app.use("/api/bidding", biddingRoute);
app.use("/api/product", productRoute);
app.use("/api/payments", paymentRoute);
app.use('/api/contact', contactRoute);

// Error handling middleware
app.use(errorHandler);

// Serve static files (uploads)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Home route
app.get("/", (req, res) => {
    res.send("Home Pages");
});

// Database connection and server start
const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.DATABASE_CLOUD)
    .then(() => {
        // Start the server
        app.listen(PORT, () => {
            console.log(`Server Running on port ${PORT}`);
        });

        // Start the periodic auction check job
        startAuctionCheckJob(); // Automatically starts the job when the server is live
    })
    .catch((err) => {
        console.log(err);
    });

// Graceful shutdown
process.on("SIGINT", () => {
    console.log("Server shutting down...");
    process.exit();
});