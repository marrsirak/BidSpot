const sendEmail = require('../utils/sendMail'); // Adjust the path to where your sendmail.js file is located
const Contact = require('../models/contactModel'); // Import the Contact model
const User = require('../models/UserModel');
require('dotenv').config();  // To load the .env variables

// Controller to handle sending the contact form email
const sendMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate the incoming data
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Save the contact form data to the database
    const contact = new Contact({
      name,
      email,
      subject,
      message,
    });

    await contact.save(); // Save to the database

    // Prepare the acknowledgment email content
    const acknowledgmentMessage = `
      <p>Dear ${name},</p>
      <p>Thank you for reaching out! We have received your email and will get back to you shortly.</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <p>Best regards,<br/>The BidSpot Team</p>
    `;

    // Send acknowledgment email to the user
    await sendEmail({
      email: email,  // Send to the user who submitted the form
      subject: 'Thank you for contacting us!',
      message: acknowledgmentMessage,
    });

    // Prepare the email content for the admin
    const emailMessage = `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `;

    // Use the SMTP_EMAIL from the .env file as the recipient
    const recipientEmail = process.env.SMTP_EMAIL;

    // Call the sendEmail function to send the email to the admin
    await sendEmail({
      email: recipientEmail,  // Use the value from the .env file as the recipient
      subject: `Contact Form Message: ${subject}`,
      message: emailMessage,
    });

    // Send a response indicating success
    res.status(200).json({ message: 'Message sent successfully, and an acknowledgment email has been sent to the user!' });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: 'Failed to send the message and save to database' });
  }
};

// Fetch all contact messages
const getAllContacts = async (req, res) => {
    try {
      const contacts = await Contact.find(); // Fetch all contacts from the database
      res.status(200).json(contacts); // Return the list of contacts
    } catch (error) {
      console.error('Error fetching contacts:', error);
      res.status(500).json({ error: 'Failed to fetch contacts' });
    }
  }; 

  const replyToMessage = async (req, res) => {
    const { replied, replyMessage } = req.body;
  
    try {
      // Find the message in the database
      const message = await Contact.findById(req.params.id);
      if (!message) {
        return res.status(404).json({ error: "Message not found" });
      }
  
      // Update the message with reply details
      message.replied = replied;
      message.replyMessage = replyMessage;
      await message.save();
  
      // Prepare the email content for the user
      const replyEmailContent = `
        <p>Dear ${message.name},</p>
        <p>We have reviewed your message and here is our response:</p>
        <p><strong>Your Original Message:</strong></p>
        <p>${message.message}</p>
        <hr/>
        <p><strong>Our Reply:</strong></p>
        <p>${replyMessage}</p>
        <p>Best regards,<br/>The BidSpot Team</p>
      `;
  
      // Send email to the user
      await sendEmail({
        email: message.email, // Send to the user
        subject: `Reply to Your Inquiry: ${message.subject}`,
        message: replyEmailContent,
      });
  
      res.json({ success: true, message: "Reply saved and email sent successfully", data: message });
    } catch (error) {
      console.error("Error replying to message:", error);
      res.status(500).json({ error: "Server error" });
    }
  }; 

  const getUserMessages = async (req, res) => {
    try {
      // Get logged-in user details
      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
  
      // Find messages that match the user's email
      const messages = await Contact.find({ email: user.email });
  
      res.status(200).json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Server error" });
    }
  };

module.exports = { sendMessage, getAllContacts, replyToMessage, getUserMessages };