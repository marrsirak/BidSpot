import { Title, Body, Caption, Container, PrimaryButton, commonClassNameOfInput } from "../components/common/Design";
import { useState } from 'react';
import { toast } from 'react-toastify'; // Import toast from react-toastify
import 'react-toastify/dist/ReactToastify.css'; // Import styles

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok) {
        // Success message with React Toast
        toast.success('Message sent successfully!');
      } else {
        // Error message with React Toast
        toast.error('Error sending message: ' + result.error);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Display general error message with React Toast
      toast.error('Error sending message. Please try again.');
    }
  };

  return (
    <Container className="py-16">
        {/* Hero Section */}
        <div 
            className="text-center mb-16 mt-16 bg-cover bg-center py-16 px-8 rounded-lg"
            style={{ backgroundImage: "url('images/common/bg.png')" }}
        >
            <Title level={2} className="mb-4 text-white">Get in Touch</Title>
            <Body className="max-w-2xl mx-auto text-white">
            Have questions or need assistance? Our team is here to help you with any inquiries about
          auctions, bidding, or selling on our platform.
            </Body>
        </div>

      {/* Contact Content */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Contact Information */}
        <div className="space-y-8 bg-cover bg-center bg-gray-800 bg-opacity-60 p-8 rounded-lg" style={{ backgroundImage: "url('/images/common/conback.png')" }}>
          <div>
            <Caption className="text-lg font-semibold mb-2 text-white">Visit Us</Caption>
            <Body className="text-white">
              Ras Abebe Aragay St<br />
              Bid City, BC A1B 2C3<br />
              Ethiopia
            </Body>
          </div>

          <div>
            <Caption className="text-lg font-semibold mb-2 text-white">Contact Info</Caption>
            <Body className="text-white">
              Phone: +251 11 123 4567<br />
              Email: support@bidspot.com<br />
              Live Chat: Available 24/7
            </Body>
          </div>

          <div>
            <Caption className="text-lg font-semibold mb-2 text-white">Business Hours</Caption>
            <Body className="text-white">
              Monday-Friday: 9 AM - 8 PM EST<br />
              Saturday: 10 AM - 6 PM EST<br />
              Sunday: Closed
            </Body>
          </div>
        </div>


        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6 mt-7">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className={commonClassNameOfInput}
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={commonClassNameOfInput}
          />
        </div>
      </div>

      <div>
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          className={commonClassNameOfInput}
        />
      </div>

      <div>
        <textarea
          name="message"
          placeholder="Your Message"
          rows="6"
          value={formData.message}
          onChange={handleChange}
          className={commonClassNameOfInput}
        ></textarea>
      </div>

      <PrimaryButton className="w-full md:w-auto">Send Message</PrimaryButton>
    </form>
      </div>

      {/* Map Section */}
      <div className="mb-16">
        <iframe
          title="BidSpot Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5553774770815!2d38.74449637420259!3d9.01299478924096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85c4ad54c66b%3A0x9996e370bae4e5f0!2sSt.%20Mary&#39;s%20University!5e0!3m2!1sen!2set!4v1738993187627!5m2!1sen!2set"
          style={{ width: '100%', height: '500px' }} // Custom height here
          className="rounded-xl border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>



      {/* Support CTA */}
      <div className="text-center bg-gray-50 p-12 rounded-xl">
        <Title level={3} className="mb-4">24/7 Customer Support</Title>
        <Body className="mb-8 max-w-xl mx-auto">
          Our dedicated support team is available round the clock to assist you with any platform-related
          queries or technical issues.
        </Body>
        <PrimaryButton className="mx-auto" as="a" href="https://t.me/siosty" target="_blank" rel="noopener noreferrer">
          Chat Now
        </PrimaryButton>
      </div>
    </Container>
  );
};

export default Contact;