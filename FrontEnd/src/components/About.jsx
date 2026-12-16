import { Link } from "react-router-dom";
import { Title, Body, Caption, Container, PrimaryButton, Heading } from "../components/common/Design";

const AboutUs = () => {
  return (
    <Container className="py-16">
        {/* Hero Section */}
        <div 
            className="text-center mb-16 mt-16 bg-cover bg-center py-16 px-8 rounded-lg"
            style={{ backgroundImage: "url('images/common/bg.png')" }}
        >
            <Title level={2} className="mb-4 text-white">About BidSpot</Title>
            <Body className="max-w-2xl mx-auto text-white">
            We're revolutionizing the online auction space with a platform that combines innovation,
            transparency, and user-friendly experiences.
            </Body>
        </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <Heading 
            title="Our Mission" 
            subtitle="Empowering buyers and sellers through fair and accessible auctions"
          />
          <Body className="mt-4">
            At BidSpot, our mission is to build a dynamic and inclusive marketplace where 
            individuals and businesses can participate with absolute confidence. We are 
            committed to providing competitive pricing, transparent processes, and secure 
            transactions that ensure a seamless experience for both buyers and sellers. 
            By leveraging cutting-edge technology and innovative solutions, we strive to offer 
            a platform that meets the diverse needs of our users.
          </Body>
          <Body className="mt-4">
            Our goal is not just to 
            facilitate trade, but to foster trust, transparency, and integrity across every interaction. 
            Through these core values, we aim to create a thriving community where everyone has the 
            opportunity to succeed, grow, and achieve their goals with peace of mind, knowing that their 
            experience is safe, fair, and rewarding.
          </Body>
        </div>
        
        <div>
          <Heading 
            title="Our Vision" 
            subtitle="Leading the digital transformation of auction commerce"
          />
          <Body className="mt-4">
            At BidSpot, our vision is to create a marketplace that empowers people from all 
            walks of life to engage in trade with trust and ease. We aspire to build a platform 
            that transcends geographical barriers, enabling buyers and sellers to connect and 
            transact seamlessly. Our goal is to become the leading marketplace that not only 
            facilitates commerce but also nurtures relationships, fosters innovation, and promotes 
            inclusivity.
          </Body>
          <Body className="mt-4">
            We envision a future where BidSpot is synonymous with security, reliability, and fairness, 
            where every transaction is a step towards building a more connected and prosperous global 
            community. Through constant innovation, we aim to revolutionize the way people buy and sell, 
            ensuring that our platform remains at the forefront of the digital marketplace.
          </Body>
        </div>
      </div>
      <div className="text-center mb-12 mt-12">
        <Title level={3} className="mb-2">Meet Our Members</Title>
        <Body className="max-w-2xl mx-auto">
            Empowering buyers and sellers through fair and accessible auctions.
        </Body>
        </div>
      {/* Team Section */}
      <div className="grid md:grid-cols-4 gap-8 text-center">
        {[
            { name: 'Sirak Gebremedhin', img: '/members/Sirak.png' },
            { name: 'Adonias Amare', img: '/members/Adoni.png' },
            { name: 'Dagem Birhanu', img: '/members/Dagem.png' },
            { name: 'Yared Yityal', img: '/members/Yared.png' }
        ].map((member) => (
            <div key={member.name} className="p-6 rounded-lg hover:bg-gray-50 transition">
            <img 
                src={member.img} 
                alt={member.name} 
                className="w-40 h-40 mx-auto mb-4 rounded-full object-cover border-4 border-black" 
            />
            <Caption className="text-lg font-semibold mb-2">{member.name}</Caption>
            <Body className="text-sm">Co-Founder & CEO</Body>
            </div>
        ))}
        </div>

      {/* Values Section */}
      <div className="bg-gray-50 p-12 rounded-xl mb-16">
        <Title level={3} className="text-center mb-8">Our Core Values</Title>
        <div className="grid md:grid-cols-3 gap-8">
            {[
            { title: 'Integrity', content: 'Transparent operations and honest dealings', img: 'integrity.png' },
            { title: 'Innovation', content: 'Continuous improvement through technology', img: 'innovation.png' },
            { title: 'Community', content: 'Building trust through collaborative relationships', img: 'commuity.png' },
            ].map((value) => (
            <div key={value.title} className="text-center p-6">
                <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <img
                    src={`/values/${value.img}`}
                    alt={value.title}
                    className="w-16 h-16 object-contain"
                />
                </div>
                <Caption className="text-lg font-semibold mb-2">{value.title}</Caption>
                <Body className="text-sm">{value.content}</Body>
            </div>
            ))}
        </div>
        </div>

      {/* CTA Section */}
      <div className="text-center">
        <Title level={3} className="mb-4">Join Our Community</Title>
        <Body className="mb-8 max-w-xl mx-auto">
          Ready to experience the future of online auctions? Create your account today and start
          bidding or selling with confidence.
        </Body>
        {/* <PrimaryButton className="mx-auto">Get Started</PrimaryButton> */}
        <Link to="/register">
            <PrimaryButton className="mx-auto">Get Started</PrimaryButton>
        </Link>
      </div>
    </Container>
  );
};

export default AboutUs;