const axios = require("axios");

// Chapa Base URL and Secret Key
const CHAPA_URL = process.env.CHAPA_URL || "https://api.chapa.co/v1/transaction/initialize";
const CHAPA_SECRET_KEY = process.env.CHAPA_SECRET_KEY;

// Function to Initialize Payment
const initializeChapaPayment = async (chapaData) => {
  // Basic validation (customize based on your required fields)
  if (!chapaData || !chapaData.amount || !chapaData.currency || !chapaData.email) {
    throw new Error("Missing required payment data fields");
  }

  try {
    const response = await axios.post(
      CHAPA_URL,
      chapaData,
      {
        headers: {
          Authorization: `Bearer ${CHAPA_SECRET_KEY}`,
        },
        timeout: 60000, // Timeout set to 60,000 milliseconds (1 minute)
      }
    );
    return response.data;
  } catch (error) {
    console.error("Chapa Payment Initialization Error:", error.response ? error.response.data : error.message);
    throw new Error(error.response ? error.response.data.message : error.message);
  }
};

module.exports = { initializeChapaPayment };