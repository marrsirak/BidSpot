const express = require("express");
const { registerUser, loginUser, loginStatus, logoutuser, loginAsSeller, getuser, getuserBalance, getAllUser, estimateIncome, sendResetCode, verifyResetCode, updatePassword } = require("../controllers/userCtr");
const { protect, isAdmin, validateResetToken } = require("../middleware/authmiddleware");
const router = express.Router();

router.post("/register" , registerUser)
router.post("/login" , loginUser)
router.get("/loggedin" , loginStatus)
router.get("/logout" , logoutuser)
router.post("/seller" , loginAsSeller)
router.get("/getuser" , protect , getuser)
router.get("/sell-amount" , protect , getuserBalance)

router.get("/estimate-income" , protect , isAdmin, estimateIncome)
router.get("/users" , protect , isAdmin , getAllUser)

router.post("/reset-password", sendResetCode);
router.post("/verify-reset-code", verifyResetCode);
router.put('/update-password', validateResetToken, updatePassword);


module.exports = router