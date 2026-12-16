const asyncHandler = require("express-async-handler"); 
const User=require("../models/UserModel");
const BiddingProduct = require("../models/biddingModel");
const Product = require("../models/productModel");
const sendEmail = require("../utils/sendMail");
const biddingProduct = require("../models/biddingModel");
const mongoose = require("mongoose");

const getBiddinghistory = asyncHandler(async (req, res) => {
   const { productId}=req.params;
   const biddingHistory= await BiddingProduct.find({product : productId}).sort("-createdAt").populate("user").populate("product");
   res.status(200).json(biddingHistory)

});

const placeBid = asyncHandler(async (req, res) => {
  const { productId , price }= req.body;
  const userId= req.user.id;

  const product = await Product.findById(productId);
  if(!product.isVerify){
    res.status(400);
    throw new Error("bidding is not verified for these products");
  }
  
  if(!product || product.isSoldout ===true){
    res.status(400);
    throw new Error("Invalid product or bidding is closed");
  }

  const existinguserBid = await BiddingProduct.findOne({user:userId, product: productId});
  
  if(existinguserBid){
    if(price <= existinguserBid.price){
        res.status(400);
        throw new Error ("Your bid must be higher than your previously bid");
    }
    existinguserBid.price=price;
    await existinguserBid.save();
    return res.status(200).json({ biddingProduct : existinguserBid });

  }else{
    const highestBid = await BiddingProduct.findOne({product: productId}).sort({price:-1});
    if(highestBid && price <= highestBid.price){
        res.status(400);
        throw new Error ("Your bid must be higher than the current highest bid");
    }
  }
  const biddingProduct=await BiddingProduct.create({
    user: userId,
    product: productId,
    price,
  });
  res.status(200).json(biddingProduct);
});


const sellProduct = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const userId = req.user.id;

  // Validate product ID
  if (!productId) {
    res.status(400);
    throw new Error("Product ID is required");
  }

  // Find the product
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  // Check if the user is authorized to sell the product
  if (product.user.toString() !== userId) {
    res.status(403);
    throw new Error("You are not authorized to sell this product");
  }

  // Check if the product is already sold
  if (product.isSoldout) {
    res.status(400);
    throw new Error("Product is already sold");
  }

  // Find the highest bid for the product
  const highestBid = await biddingProduct.findOne({ product: productId })
    .sort({ price: -1 })
    .populate("user");

  if (!highestBid) {
    res.status(400);
    throw new Error("No winning bid found for the product");
  }

  // Calculate commission and final price
  const commissionRate = product.commission || 0; // Default to 0 if not set
  const commissionAmount = (commissionRate / 100) * highestBid.price;
  const finalPrice = highestBid.price - commissionAmount;

  // Find the seller
  const seller = await User.findById(product.user);
  if (!seller) {
    res.status(404);
    throw new Error("Seller not found");
  }
  
  product.isSoldout = true;
  product.soldTo = highestBid.user._id; // Set the buyer's ID
  product.soldPrice = finalPrice;

  // Update admin's commission balance
  const admin = await User.findOne({ role: "admin" });
  if (admin) {
    admin.commissionBalance = (admin.commissionBalance || 0) + commissionAmount;
    await admin.save();
  }

  // Update seller's balance
  seller.balance = (seller.balance || 0) + finalPrice;
  await seller.save();

  // Save product
  await product.save();

  // Send email to the buyer (winning bidder)
  try {
    // Define email content as a constant
    const emailContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width">
      </head>
      <body style="margin: 0; padding: 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header -->
          <div style="background-color: #000000; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <img src="https://ucarecdn.com/2d166279-3dbd-4273-a9c7-35bad26421e8/" alt="BidSpot Logo" style="height: 40px;">
          </div>
      
          <!-- Content -->
          <div style="padding: 30px 25px; color: #333333;">
            <h1 style="color: #000000; font-size: 24px; margin-bottom: 25px;">
              Congratulations, ${highestBid.user.name || "Valued Customer"}!
            </h1>
            
            <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
              You've successfully won the auction for:
            </p>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 6px; margin-bottom: 25px;">
              <h2 style="color: #000000; font-size: 20px; margin: 0 0 10px 0;">
                ${product.title}
              </h2>
              <p style="font-size: 18px; margin: 0; color: #2c3e50;">
                Winning Bid: <strong style="color: #27ae60;">ETB${highestBid.price.toFixed(2)}</strong>
              </p>
            </div>
      
            <div style="margin-top: 25px;">
              <h3 style="color: #000000; font-size: 18px; margin-bottom: 15px;">Next Steps:</h3>
              <ul style="padding-left: 20px; margin: 0 0 25px 0;">
                <li style="margin-bottom: 10px;">Seller will contact you within 24 hours</li>
                <li style="margin-bottom: 10px;">Complete payment through secure portal</li>
                <li>Arrange shipping/pickup details</li>
              </ul>
            </div>
      
            <div style="text-align: center; margin: 30px 0;">
              <a href="${product.url}" 
                style="background-color: #000000; color: #ffffff; padding: 12px 25px; 
                        text-decoration: none; border-radius: 25px; font-weight: 500;
                        display: inline-block; transition: background-color 0.3s;">
                View Product Details
              </a>
            </div>
          </div>
      
          <!-- Footer -->
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center; 
                      border-radius: 0 0 8px 8px; font-size: 14px; color: #7f8c8d;">
            <p style="margin: 5px 0;">BidSpot Auction Services</p>
            <p style="margin: 5px 0;">123 Auction Street, Bid City, BC A1B 2C3</p>
            <p style="margin: 5px 0;">
              <a href="https://bidspot.com/contact" style="color: #000000; text-decoration: none;">Contact Support</a> 
              | 
              <a href="https://bidspot.com/terms" style="color: #000000; text-decoration: none;">Terms of Service</a>
            </p>
            <p style="margin: 15px 0 0 0; font-size: 12px;">
              This is an automated message - please do not reply directly to this email
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send the email
    await sendEmail({
      email: highestBid.user.email,
      subject: "Congratulations! You won the auction! 🎉 - BidSpot",
      message: emailContent, // Pass the email content here
    });
  } catch (emailError) {
    console.error("Error sending email to the winner:", emailError.message);
  }

  // Respond to the client
  res.status(200).json({ message: "Product has been sold successfully" });
});

module.exports ={
    getBiddinghistory,
    placeBid,
    sellProduct,

}