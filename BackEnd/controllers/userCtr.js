const sendEmail = require("../utils/sendMail");
const asyncHandler = require("express-async-handler");
const User = require("../models/UserModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const generateToken = (id) => {
    return jwt.sign({id} , process.env.JWT_SECRET, {expiresIn: "1d"});
}
const registerUser = asyncHandler(async (req,res) => {
    const {name,email,password,phoneNumber} = req.body;

    if(!name || !email || !password || !phoneNumber){
        res.status(400);
        throw new Error("Please fill in all the required fields");
    }

    const userExists = await User.findOne({ email })
    if(userExists) {
        res.status(400);
        throw new Error("Email is already in use"); 
    }

    const user = await User.create({
        name,
        email,
        password,
        phoneNumber,
    })
    const token = generateToken(user._id)
    res.cookie("token" , token, {
        path: "/",
        expires: new Date(Date.now() + 1000 * 86400), //1day
        sameSite: "none",
        secure: true,
    });
    if (user) {
        const {_id,name, email, photo, role, phoneNumber} = user;
        res.status(201).json({_id,name, email, photo, role, phoneNumber });
    }else{
        res.status(400);
        throw new Error("Invalid User Data");
    }
});

const loginUser = asyncHandler(async (req,res) => {
    const { email , password } = req.body;
    if (!email || !password) {
        res.status(400);
        throw new Error("Please add email & password"); 
    }

    const user = await User.findOne({ email })
    if (!user) {
        res.status(404);
        throw new Error("User Not Found"); 
    }

    const passwordIsCorret = await bcrypt.compare(password, user.password);

    const token = generateToken(user._id);
    res.cookie("token" , token, {
        path: "/",
        expires: new Date(Date.now() + 1000 * 86400), //1day
        sameSite: "none",
        secure: true,
    });

    if (user && passwordIsCorret) {
        const {_id,name, email, photo, role } = user;
        res.status(201).json({_id,name, email, photo, role });
    }else{
        res.status(400);
        throw new Error("Invalid User Data");
    }
});

const loginStatus = asyncHandler(async (req,res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.json(false);
    }

    const verified = jwt.verify(token, process.env.JWT_SECRET);
    if (verified) {
        return res.json(true);
    }
    return res.json(false);
});

const logoutuser = asyncHandler(async (req,res) => {
    res.cookie("token" , "", {
        path: "/",
        expires: new Date(0),
        sameSite: "none",
        secure: true,
    });
    return res.status(200).json({message: "Successfully Logged Out"})
});

const loginAsSeller = asyncHandler(async (req,res) => {
    const { email , password } = req.body;
    if (!email || !password) {
        res.status(400);
        throw new Error("Please add email & password"); 
    }

    const user = await User.findOne({ email })
    if (!user) {
        res.status(404);
        throw new Error("User Not Found"); 
    }

    const passwordIsCorret = await bcrypt.compare(password, user.password);
    if (!passwordIsCorret) {
        res.status(404);
        throw new Error("Invalid Password"); 
    }

    //if password is correct update the role to a "seller" => user mus be registered.
    user.role = "seller";
    await user.save();

    const token = generateToken(user._id);
    res.cookie("token" , token, {
        path: "/",
        expires: new Date(Date.now() + 1000 * 86400), //1day
        sameSite: "none",
        secure: true,
    });

    if (user && passwordIsCorret) {
        const {_id,name, email, photo, role} = user;
        res.status(201).json({_id,name, email, photo, role });
    }else{
        res.status(400);
        throw new Error("Invalid User Data");
    }
});

const getuser = asyncHandler(async (req,res) => {
    const user = await User.findById(req.user._id).select("-password");
    res.status(200).json(user);
});

const getuserBalance = asyncHandler(async (req,res) => {
    const user = await User.findById(req.user._id);
    if (!user) {
        res.status(404)
        throw new Error("User not found");
    }
    res.status(200).json({
        balance: user.balance,
    });
});

const getAllUser = asyncHandler(async (req,res) => {
    const userList = await User.find({})

    if (!userList.length) {
        return res.status(404).json({message: "No User Found"});
    }

    res.status(200).json(userList);
});

const estimateIncome = asyncHandler(async (req, res) => {
    try {
        const admin = await User.findOne({ role: "admin" });
        if (!admin) {
            return res.status(404).json({ message: "No User Found" });
        }
        const commissionBalance = admin.commissionBalance;
        res.status(200).json({ commissionBalance });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

const sendResetCode = async (req, res) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }
  
      // Check if user exists
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
  
      // Generate a 6-digit reset code
      const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  
      // Set the expiration time for the code (e.g., 10 minutes from now)
      const resetCodeExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
  
      // Store the reset code and expiration time in the database
      user.resetCode = resetCode;
      user.resetCodeExpires = resetCodeExpires;
      await user.save();
  
      // Generate a JWT token containing the email (this token is temporary and will expire after a certain time)
      const resetToken = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: '10m' });
    
    // Send the token in the response (or set a cookie if that's your design)
      
  
      // Define email content
      const passMail = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Password Reset</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif;">
          <div style="background-color: #f8f9fa; padding: 20px; font-family: Arial, sans-serif; text-align: center;">
            <div style="max-width: 500px; background: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); margin: auto;">
              <h2 style="color: black; font-size: 30px; font-weight: 700; margin-bottom: 10px;">🔐 Password Reset Request</h2>
              <p style="font-size: 16px; color: #6b7177; margin-bottom: 20px;">
                Use the code below to reset your password. This code will expire in 10 minutes.
              </p>
              <div style="display: inline-block; background: black; color: white; font-size: 22px; font-weight: bold; padding: 10px 20px; border-radius: 5px; margin: 10px 0;">
                ${resetCode}
              </div>
              <p style="font-size: 15px; color: #6b7177; margin-top: 15px;">
                If you did not request a password reset, please ignore this email.
              </p>
              <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
              <a href="https://bidspot.com/reset-password?token=${resetToken}"
                style="display: inline-block; background: black; color: white; font-size: 18px; font-weight: 500; padding: 12px 24px; text-decoration: none; border-radius: 30px; border: 2px solid black; transition: all 0.3s ease-in-out;"
                onmouseover="this.style.backgroundColor='white'; this.style.color='black';"
                onmouseout="this.style.backgroundColor='black'; this.style.color='white';">
                Reset Your Password
              </a>
              <p style="font-size: 14px; color: #6b7177; margin-top: 15px;">
                BidSpot Team | <a href="https://bidspot.com" style="color: #007bff; text-decoration: none;">Visit our website</a>
              </p>
            </div>
          </div>
        </body>
        </html>
      `;
  
      // Prepare email options
      const emailOptions = {
        email: email,
        subject: "🔐 BidSpot Password Reset Code",
        message: passMail, // Pass HTML content
      };
  
      // Send email
      await sendEmail(emailOptions);
  
      // Respond with success
      res.status(200).json({ message: "Reset code sent successfully", resetToken });
    } catch (error) {
      console.error("Error sending reset code:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const verifyResetCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: "Code is required" });
    }

    // Find the user with the reset code
    const user = await User.findOne({ resetCode: code });

    if (!user) {
      return res.status(400).json({ message: "Invalid code" });
    }

    // If the code is valid, return success
    res.status(200).json({ message: "Code verified successfully" });

  } catch (error) {
    console.error("Error verifying reset code:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}; 

const updatePassword = async (req, res) => {
  const { newPassword, confirmPassword, resetToken } = req.body; // Get resetToken from request body

  try {
    // Validate inputs
    if (!newPassword || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    if (!resetToken) {
      return res.status(401).json({ error: 'Password reset token is missing' });
    }

    // Verify the reset token
    const decoded = jwt.verify(resetToken, process.env.JWT_SECRET);

    // Find the user by email from the token payload
    const user = await User.findOne({ email: decoded.email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Update the user's password (pre-save hook will handle the hashing)
    user.password = newPassword;
    await user.save();

    // Respond with success message
    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Password update error:', error);

    // Handle specific JWT errors
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Reset token expired - Please request a new link' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid reset token' });
    }

    // Handle other errors
    res.status(500).json({ error: 'Server error during password update' });
  }
}; 
  

module.exports = {
    registerUser,
    loginUser,
    loginStatus,
    logoutuser,
    loginAsSeller,
    getuser,
    getuserBalance,
    getAllUser,
    estimateIncome,
    sendResetCode,
    verifyResetCode,
    updatePassword,
};
