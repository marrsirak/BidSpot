const asyncHandler = require("express-async-handler");
const User = require("../models/UserModel");
const jwt = require("jsonwebtoken");

const protect = asyncHandler(async (req, res, next) => {
    try {
        const token = req.cookies.token;
       // console.log("Token:", token); // Check if token is present

        if (!token) {
            res.status(401);
            throw new Error("Not Authorized. No token provided.");
        }

        // Verify token and log the verification result
        const verified = jwt.verify(token, process.env.JWT_SECRET);
       // console.log("Token verified:", verified);

        const user = await User.findById(verified.id).select("-password");
        if (!user) {
            res.status(401);
            throw new Error("User not found.");
        }

        req.user = user; // Attach user to request
        next(); // Continue to the next middleware or route handler
    } catch (error) {
        console.error("Authorization error:", error.message); // Log the actual error
        res.status(401);
        throw new Error("Not Authorized To Access This Page, Please login.");
    }
});

const validateResetToken = (req, res, next) => {
    // Retrieve the token from the request body instead of cookies
    const resetToken = req.body.resetToken;
    if (!resetToken) {
      return res.status(401).json({ error: 'Password reset token required' });
    }
    try {
      const decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
      req.resetEmail = decoded.email;
      next();
    } catch (error) {
      return res.status(400).json({ error: 'Invalid or expired password reset token' });
    }
  };

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    }else{
        res.status(403);
        throw new Error("Access Dened, you are not an admin");
        
    }
}
const isSeller = (req, res, next) => {
    if (req.user && req.user.role === "seller" || req.user.role === "admin" || req.user.role === "bank") {
        next();
    }else{
        res.status(403);
        throw new Error("Access Dened, you are not a Seller");
        
    }
}

module.exports = { 
    protect,
    isAdmin,
    isSeller,
    validateResetToken,
};
