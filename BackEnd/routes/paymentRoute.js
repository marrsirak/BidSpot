const express = require("express");
const { payNow, verifyPayment } = require("../controllers/paymentController.js");
const { protect } = require("../middleware/authmiddleware.js");

const router = express.Router();

router.post("/pay-now", protect, payNow);
router.post("/verify-payment", protect, verifyPayment);

module.exports = router;