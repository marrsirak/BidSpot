import { Link } from "react-router-dom";
import { Title, Body, Caption, Container, PrimaryButton, Heading } from "../components/common/Design";

const Services = () => {
  return (
      <Container className="py-16">
        {/* Hero Section */}
        <div 
            className="text-center mb-16 mt-16 bg-cover bg-center py-16 px-8 rounded-lg"
            style={{ backgroundImage: "url('images/common/bg.png')" }}
        >
            <Title level={2} className="mb-4 text-white">Our Services</Title>
            <Body className="max-w-2xl mx-auto text-white">
            Discover comprehensive auction solutions designed for both buyers and sellers, featuring
          secure transactions, expert support, and innovative bidding tools.
            </Body>
        </div>

      {/* Main Services */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {[
            {
            title: "Online Auctions",
            description: "Participate in real-time bidding from anywhere in the world",
            features: ["Live bidding interface", "Automatic bid increments", "Time extension rules"],
            img: "/service/auction.png", // Image for Online Auctions
            },
            {
            title: "Seller Solutions",
            description: "Professional selling services for individuals and businesses",
            features: ["Commission management", "Item promotion", "Secure payment processing"],
            img: "/service/buy.png", // Image for Seller Solutions
            },
            {
            title: "Buyer Services",
            description: "Tools and support for successful bidding",
            features: ["Bid tracking alerts", "Proxy bidding", "Condition reports"],
            img: "/service/coin.png", // Image for Buyer Services
            },
        ].map((service, index) => (
            <div key={index} className="p-8 border rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center mb-6">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
                <img src={service.img} alt={service.title} className="w-20 h-20 object-cover" /> {/* Larger image */}
                </div>
            </div>
            <Caption className="text-xl font-semibold mb-4">{service.title}</Caption>
            <Body className="mb-4">{service.description}</Body>
            <ul className="space-y-2">
                {service.features.map((feature, fIndex) => (
                <li key={fIndex} className="flex items-center text-sm text-gray-600">
                    <span className="mr-2 text-green">✓</span>
                    {feature}
                </li>
                ))}
            </ul>
            </div>
        ))}
        </div>
      {/* Process Section */}
      <div className="bg-gray-50 p-12 rounded-xl mb-16">
        <Title level={3} className="text-center mb-8">How It Works</Title>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: "01", title: "List or Browse", text: "Sellers create listings or buyers browse auctions" },
            { step: "02", title: "Bid & Participate", text: "Engage in real-time bidding process" },
            { step: "03", title: "Secure Payment", text: "Safe transaction processing" },
            { step: "04", title: "Delivery", text: "Item transfer and documentation" }
          ].map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-md">
                <span className="text-xl font-bold text-green">{step.step}</span>
              </div>
              <Caption className="text-lg font-semibold mb-2">{step.title}</Caption>
              <Body className="text-sm">{step.text}</Body>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="mb-16">
        <Heading 
          title="Transparent Pricing" 
          subtitle="Competitive rates with no hidden fees"
          className="text-center mb-8"
        />
        <div className="grid md:grid-cols-2 gap-8 mt-5">
          <div className="p-8 border rounded-xl">
            <Caption className="text-xl font-semibold mb-4">For Sellers</Caption>
            <div className="flex items-end mb-4">
              <span className="text-4xl font-bold mr-2">5%</span>
              <Body className="text-gray-600">Flat commission rate</Body>
            </div>
            <ul className="space-y-2 mb-6 pl-8">
                <li className="text-sm text-gray-600">• No listing fees</li>
                <li className="text-sm text-gray-600">• Free professional photography</li>
                <li className="text-sm text-gray-600">• Marketing package included</li>
                <li className="text-sm text-gray-600">• Secure payment processing</li>
                <li className="text-sm text-gray-600">• Expert auction management</li>
                <li className="text-sm text-gray-600">• Inventory tracking tools</li>
                <li className="text-sm text-gray-600">• Customizable product listings</li>
            </ul>
            <PrimaryButton className="w-full">Start Selling</PrimaryButton>
          </div>

          <div className="p-8 border rounded-xl">
            <Caption className="text-xl font-semibold mb-4">For Buyers</Caption>
            <div className="flex items-end mb-4">
              <span className="text-4xl font-bold mr-2">0%</span>
              <Body className="text-gray-600">Buyer's premium</Body>
            </div>
            <ul className="space-y-2 mb-6 pl-8">
                <li className="text-sm text-gray-600">• No listing fees</li>
                <li className="text-sm text-gray-600">• Free professional photography</li>
                <li className="text-sm text-gray-600">• Marketing package included</li>
                <li className="text-sm text-gray-600">• Secure payment processing</li>
                <li className="text-sm text-gray-600">• Expert auction management</li>
                <li className="text-sm text-gray-600">• Inventory tracking tools</li>
                <li className="text-sm text-gray-600">• Customizable product listings</li>
            </ul>
            <PrimaryButton className="w-full">Start Bidding</PrimaryButton>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <Title level={3} className="mb-4">Ready to Get Started?</Title>
        <Body className="mb-8 max-w-xl mx-auto">
          Join thousands of satisfied users who trust BidSpot for their auction needs. Create your
          free account today and unlock full access to our platform.
        </Body>
        <div className="flex justify-center gap-4">
        <Link to="/register">
            <PrimaryButton>Register Now</PrimaryButton>
        </Link>
        <PrimaryButton className="bg-white !text-black border-2 border-black">
            Learn More
        </PrimaryButton>
        </div>
      </div>
    </Container>
  );
};

export default Services;