import { Title, Body, Container } from "../components/common/Design";

const PrivacyPolicy = () => {
  return (
    <Container className="py-16">
      {/* Hero Section */}
      <div 
        className="text-center mb-16 mt-16 bg-cover bg-center py-16 px-8 rounded-lg"
        style={{ backgroundImage: "url('images/common/bg.png')" }}
      >
        <Title level={2} className="mb-4 text-white">Privacy Policy</Title>
        <Body className="mb-6 text-sm text-white text-center">
          Last Updated: [Insert Date]
        </Body>
      </div>
      
      <div className="max-w-3xl mx-auto">
        <div className="space-y-8">
          {/* Introduction */}
          <div>
            <Title level={4} className="mb-4">1. Introduction</Title>
            <Body className="text-gray-600">
              At BidSpot, we prioritize your privacy and are committed to safeguarding your personal data. This Privacy Policy outlines the types of information we collect, how we use it, and the measures we take to protect it.
            </Body>
          </div>

          {/* Information Collection */}
          <div>
            <Title level={4} className="mb-4">2. Information We Collect</Title>
            <Body className="text-gray-600">
              We collect various types of information, including:
            </Body>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Personal information such as name, email address, and contact details provided during account registration.</li>
              <li>Transaction data related to purchases, bids, and sales made on our platform.</li>
              <li>Technical data such as IP address, browser type, and usage logs for security and analytics purposes.</li>
            </ul>
          </div>

          {/* Use of Information */}
          <div>
            <Title level={4} className="mb-4">3. How We Use Your Information</Title>
            <Body className="text-gray-600">
              We utilize your data to enhance platform functionality and user experience, including:
            </Body>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Processing transactions and managing user accounts.</li>
              <li>Providing customer support and resolving disputes.</li>
              <li>Improving platform security, detecting fraud, and enforcing compliance.</li>
              <li>Delivering personalized content and relevant advertisements.</li>
            </ul>
          </div>

          {/* Data Protection */}
          <div>
            <Title level={4} className="mb-4">4. Data Security</Title>
            <Body className="text-gray-600">
              We implement stringent security measures to protect your data from unauthorized access, disclosure, or misuse. However, no method of online transmission is entirely secure, and users should exercise caution when sharing personal information.
            </Body>
          </div>

          {/* Third-Party Sharing */}
          <div>
            <Title level={4} className="mb-4">5. Third-Party Disclosure</Title>
            <Body className="text-gray-600">
              BidSpot does not sell or rent your personal information to third parties. However, we may share data with trusted partners for essential services such as payment processing, fraud prevention, and compliance with legal obligations.
            </Body>
          </div>

          {/* Cookies & Tracking */}
          <div>
            <Title level={4} className="mb-4">6. Cookies & Tracking Technologies</Title>
            <Body className="text-gray-600">
              We use cookies and similar tracking technologies to enhance user experience, analyze traffic, and provide personalized services. Users can manage cookie preferences through their browser settings.
            </Body>
          </div>

          {/* User Rights */}
          <div>
            <Title level={4} className="mb-4">7. Your Rights & Choices</Title>
            <Body className="text-gray-600">
              You have the right to access, update, or delete your personal data stored with us. You may also opt out of marketing communications at any time by adjusting your account settings or contacting our support team.
            </Body>
          </div>

          {/* Policy Updates */}
          <div>
            <Title level={4} className="mb-4">8. Changes to This Privacy Policy</Title>
            <Body className="text-gray-600">
              We reserve the right to modify this Privacy Policy periodically. Users will be notified of significant changes via email or platform notifications. Continued use of BidSpot constitutes acceptance of the updated policy.
            </Body>
          </div>

          {/* Contact */}
          <div>
            <Title level={4} className="mb-4">9. Contact Us</Title>
            <Body className="text-gray-600">
              If you have any questions regarding our Privacy Policy, please contact us at:
              <br />
              <span className="mt-2 inline-block">privacy@bidspot.com</span>
            </Body>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PrivacyPolicy;
