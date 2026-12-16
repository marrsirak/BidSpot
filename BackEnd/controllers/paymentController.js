const asyncHandler = require("express-async-handler");
const axios = require("axios");
const Product = require("../models/productModel");
const BiddingProduct = require("../models/biddingModel");
const { initializeChapaPayment } = require("../utils/chapa");

const payNow = asyncHandler(async (req, res) => {
    const { productId } = req.body;

    if (!productId) {
        res.status(400);
        throw new Error("Product ID is required.");
    }

    // Fetch the product
    const product = await Product.findById(productId);
    if (!product) {
        res.status(404);
        throw new Error("Product not found.");
    }

    // Check if the product is already paid
    if (product.paid) {
        res.status(400);
        throw new Error("This product has already been paid for.");
    }

    // Get the highest bid for the product
    const highestBid = await BiddingProduct
        .findOne({ product: productId })
        .sort({ price: -1 })
        .populate("user"); // Get user details

    if (!highestBid) {
        res.status(404);
        throw new Error("No bids found for this product.");
    }

    // Extract user details from the highest bid
    const userPhoneNumber = highestBid.user.phoneNumber;
    const bidPrice = highestBid.price;
    const userId = highestBid.user._id.toString();

    // Ensure only the winning bidder can pay
    if (req.user.id !== userId) {
        res.status(403);
        throw new Error("You are not authorized to pay for this product.");
    }

    // Generate unique transaction reference
    const tx_ref = `tx-${productId}-${Date.now()}`;

    // Prepare data for Chapa
    const chapaData = {
        amount: bidPrice,
        currency: "ETB",
        email: highestBid.user.email,
        first_name: highestBid.user.name,
        phone_number: userPhoneNumber,
        tx_ref,
        return_url: "http://localhost:3000/winning-products",
    };

    // Call Chapa API
    const chapaResponse = await initializeChapaPayment(chapaData);

    // Save transaction ID in the product
    product.transactionId = tx_ref;
    await product.save();

    // Return Chapa response
    res.status(200).json({
        success: true,
        chapaResponse,
    });
});

const verifyPayment = asyncHandler(async (req, res) => {
    const { productIds } = req.body; // Expecting an array of product IDs

    if (!Array.isArray(productIds) || productIds.length === 0) {
        return res.status(400).json({ success: false, message: "Product IDs are required and should be an array." });
    }

    const verificationResults = [];

    for (const productId of productIds) {
        try {
            const product = await Product.findById(productId);
            if (!product) {
                verificationResults.push({ productId, success: false, message: "Product not found." });
                continue;
            }

            if (!product.transactionId) {
                verificationResults.push({ productId, success: false, message: "No payment transaction found." });
                continue;
            }

            const chapaResponse = await axios.get(
                `https://api.chapa.co/v1/transaction/verify/${product.transactionId}`,
                {
                    headers: { Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}` },
                }
            );

            if (!chapaResponse.data || chapaResponse.data.status !== "success") {
                verificationResults.push({ productId, success: false, message: "Payment verification failed." });
                continue;
            }

            // Mark product as paid
            product.paid = true;
            await product.save();

            verificationResults.push({ productId, success: true, message: "Payment verified successfully." });

        } catch (error) {
            console.error("Verification Error:", error.response?.data || error.message);
            verificationResults.push({ productId, success: false, message: "Error verifying payment.", error: error.message });
        }
    }

    return res.status(200).json({ success: true, results: verificationResults });
});

module.exports = { payNow , verifyPayment };