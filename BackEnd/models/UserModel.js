const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userSchema = mongoose.Schema({
    name:{
        type: String,
        require: [true, "Please add a name"]
    },
    email:{
        type: String,
        require: [true, "Please add a email"]
    },
    password:{
        type: String,
        require: [true, "Please provide your password"]
    },
    photo:{
        type: String,
        require: [true, "Please add a avatar"],
        default: "https://cdn.prod.website-files.com/62bdc93e9cccfb43e155104c/66c9bb923a9db545c2124817_Luffy%20pfp%20400x400%20(1).png",
    },
    phoneNumber: {
        type: String,
        required: [false, "Phone number is required"],
    },
    role:{
        type: String,
        enum: ["admin", "seller", "buyer" , "bank"],
        default: "buyer"
    },
    commissionBalance:{
        type: Number,
        default: 0,
    },
    balance:{
        type: Number,
        default: 0,
    },
    resetCode: { 
        type: String, 
        required: false 
    }, // Store the reset code
    resetCodeExpires: { 
        type: Date, 
        required: false }, // Store expiration time for the code
},
{timestamps: true}
);

userSchema.pre("save" , async function (next) {
    if (!this.isModified("password")) {
        return next();
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword
    next();
});

const User = mongoose.model("User" , userSchema)
module.exports = User;