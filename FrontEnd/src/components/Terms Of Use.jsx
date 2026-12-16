import { Title, Body, Container } from "../components/common/Design";

const TermsOfUse = () => {
  return (
    <Container className="py-16">
      {/* Hero Section */}
      <div 
        className="text-center mb-16 mt-16 bg-cover bg-center py-16 px-8 rounded-lg"
        style={{ backgroundImage: "url('images/common/bg.png')" }}
      >
        <Title level={2} className="mb-4 text-white">Terms of Use</Title>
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
              Welcome to BidSpot! These Terms of Use constitute a legally binding agreement governing your access to and utilization of our auction platform. By using BidSpot, you acknowledge and accept these terms, along with our Privacy Policy, and agree to abide by them at all times. If you do not agree to these terms, you must discontinue the use of our services immediately.
            </Body>
          </div>

          {/* User Agreement */}
          <div>
            <Title level={4} className="mb-4">2. User Agreement</Title>
            <Body className="text-gray-600 mb-4">
              By accessing and utilizing BidSpot, you confirm and agree that:
            </Body>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>You are at least 18 years old and possess the legal capacity to enter into binding contracts.</li>
              <li>All registration details you provide are accurate, complete, and up to date at all times.</li>
              <li>You will not engage in any fraudulent, misleading, or deceptive activities while using the platform.</li>
              <li>You will comply with all applicable laws, regulations, and policies governing online auctions and transactions.</li>
            </ul>
          </div>

          {/* Bidding & Selling */}
          <div>
            <Title level={4} className="mb-4">3. Bidding & Selling</Title>
            <Body className="text-gray-600">
              Every bid placed on BidSpot constitutes a legally binding agreement to purchase the item should you win the auction. Sellers are required to provide accurate, truthful descriptions of their products and fulfill their obligations to buyers. Any attempt to manipulate bidding processes or engage in deceptive practices will result in immediate account suspension or termination. BidSpot reserves the right to cancel or revoke bids and listings that appear suspicious, violate policies, or compromise the integrity of the marketplace.
            </Body>
          </div>

          {/* Fees & Payments */}
          <div>
            <Title level={4} className="mb-4">4. Fees & Payments</Title>
            <Body className="text-gray-600">
              Sellers agree to pay all applicable commission fees associated with listing and selling items on BidSpot. Buyers must complete payments within 24 hours of auction closure to finalize their purchases. Failure to remit payment in a timely manner may result in penalties, account restrictions, or legal action. All financial transactions are final unless otherwise required by applicable laws and regulations.
            </Body>
          </div>

          {/* Intellectual Property */}
          <div>
            <Title level={4} className="mb-4">5. Intellectual Property</Title>
            <Body className="text-gray-600">
              All content, trademarks, software, and intellectual property associated with the BidSpot platform remain the sole property of BidSpot. Users retain ownership of any content they create but grant BidSpot a non-exclusive, worldwide, royalty-free license to use, modify, and distribute such content in connection with platform operations. Unauthorized use, reproduction, or distribution of BidSpot’s intellectual property is strictly prohibited.
            </Body>
          </div>

          {/* Limitation of Liability */}
          <div>
            <Title level={4} className="mb-4">6. Limitation of Liability</Title>
            <Body className="text-gray-600">
              BidSpot is not liable for any disputes arising between users, inaccuracies in item descriptions, technical interruptions, or actions taken by third parties. While we strive to maintain a secure and seamless user experience, we cannot guarantee uninterrupted service or protection from all fraudulent activities. Users assume full responsibility for their interactions, transactions, and overall use of the platform.
            </Body>
          </div>

          {/* Termination */}
          <div>
            <Title level={4} className="mb-4">7. Termination</Title>
            <Body className="text-gray-600">
              BidSpot reserves the right to suspend or terminate user accounts at its sole discretion if a user is found violating these Terms of Use. Users may voluntarily close their accounts at any time, but any pending transactions or obligations must be fulfilled prior to termination.
            </Body>
          </div>

          {/* Governing Law */}
          <div>
            <Title level={4} className="mb-4">8. Governing Law</Title>
            <Body className="text-gray-600">
              These Terms of Use shall be governed by and construed in accordance with the laws of [Your Jurisdiction]. Any disputes arising from the use of BidSpot shall be resolved exclusively within the courts of [Your Jurisdiction].
            </Body>
          </div>

          {/* Changes to Terms */}
          <div>
            <Title level={4} className="mb-4">9. Changes to Terms</Title>
            <Body className="text-gray-600">
              BidSpot reserves the right to amend these Terms of Use at any time. Users will be notified of significant changes via platform notifications or email. Continued use of the platform after any modifications constitutes acceptance of the updated terms.
            </Body>
          </div>

          {/* Contact */}
          <div>
            <Title level={4} className="mb-4">10. Contact Us</Title>
            <Body className="text-gray-600">
              If you have any questions or concerns regarding these Terms of Use, you may contact our legal team at:
              <br />
              <span className="mt-2 inline-block">
                legal@bidspot.com
              </span>
            </Body>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default TermsOfUse;
