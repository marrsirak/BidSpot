const mongoose = require("mongoose");

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      require: true,
      ref: "User",    
    },
    title: {
      type: String,
      require: [true, "please add a title"],
      trim: true,    
    },
    slug: {
      type: String,
      unique: true, 
    },
    description: {
      type: String,
      require: [true, "please add a description"],
      trim: true,    
    },
    image: {
      type: Object,
      default: {},    
    },
    category: {
      type: String,
      require: [true, "please add a category"],
      default: "All",    
    },
    commission: {
      type: Number,
      default: 0,    
    },
    price: {
      type: Number,
      require: [true, "please add a price"],
    },
    minBidGap: {
      type: Number,        // This field stores the minimum bidding gap amount
      required: false,       // You can make it required or optional depending on your business rules
      min: [0, 'Minimum bidding gap must be a positive number'], // Optional: validation to ensure it's positive
    },
    height: { type: Number },
    lengthpic: { type: Number },
    width: { type: Number },
    mediumused: { type: String },
    weight: { type: Number },
    isVerify: { type: Boolean, default: false },
    isSoldout: { type: Boolean, default: false },
    soldTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",    
    },
    courtWarrant: {
      type: Object,
      default: {},
    },
    auctionEndTime: {
      type: Date,
      required: false, // Auction end time is mandatory for live bidding
    },
    isClosed: {
      type: Boolean,
      default: false, // Automatically close auctions when time ends
    },
    paid: { 
      type: Boolean, 
      default: false 
    }, // Payment status
    transactionId: { 
      type: String, 
      default: null 
    }, // Chapa Transaction ID
  },
  { timestamps: true }
);

const product = mongoose.model("Product", productSchema);
module.exports = product;