import { Container, PrimaryButton, ProfileCard, Title } from "./Design";
import { FiPhoneOutgoing } from "react-icons/fi";
import { MdOutlineAttachEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin, CiTwitter } from "react-icons/ci";
import { AiOutlineYoutube } from "react-icons/ai";
import { useLocation } from "react-router-dom";

export const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  return (
    <>
      <footer className=" relative bg-black py-16 mt-16">
        {isHomePage && <div className="bg-white w-full py-20 -mt-10 rounded-b-[40px] z-10 absolute top-0"></div>}

        <Container className={`${isHomePage ? "mt-32" : "mt-0"} flex flex-col md:flex-row justify-between gap-12`}>
          <div className="w-full md:w-1/3">
            <img src="../images/common/Logo-1.png" alt="" className="h-16"/>
            <br />
            <p className="text-gray-300">Where the best bids come together with unmatched value, creating limitless possibilities for every buyer and seller.</p>
            <div className="bg-gray-300 h-[1px] my-8"></div>
            <Title className=" font-normal text-gray-100">Get The Latest Bid Updates</Title>
            <div className="flex items-center justify-between mt-5">
              <input type="text" placeholder="Enter your email" className="w-full h-full p-3.5 py-[15px] text-sm border-none outline-none rounded-l-md" />
              <PrimaryButton className="rounded-none py-3.5 px-8 text-sm !bg-black !text-white !border !border-white hover:!bg-white hover:!text-black hover:!border-transparent rounded-r-md">
                Submit
              </PrimaryButton>
            </div>
            <p className="text-gray-300 text-sm mt-3">Email is safe. We dont spam.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full md:w-2/3">
            <div>
              <Title level={5} className="text-white font-normal">
                Our Categories
              </Title>
              <ul className="flex flex-col gap-5 mt-8 text-gray-200">
                <p>Electronics</p>
                <p>Vehicles</p>
                <p>Fashion & Accessories</p>
                <p>Furniture</p>
                <p>Collectibles</p>
                <p>Real Estate</p>
                <p>Services</p>
              </ul>
            </div>
            <div>
              <Title level={5} className="text-white font-normal">
                About Us
              </Title>
              <ul className="flex flex-col gap-5 mt-8 text-gray-200">
                <p>About BidSpot</p>
                <p>Our Story</p>
                <p>Mission & Vision</p>
                <p>Team Members</p>
                <p>Careers</p>
              </ul>
            </div>
            <div>
              <Title level={5} className="text-white font-normal">
                Quick Links
              </Title>
              <ul className="flex flex-col gap-5 mt-8 text-gray-200">
                <p>Live Lists</p>
                <p>FAQ</p>
                <p>Our Community</p>
                <p>Privacy Policy</p>
                <p>Terms Of Use</p>
              </ul>
            </div>
            <div>
              <Title level={5} className="text-white font-normal">
                Contact Us
              </Title>
              <ul className="flex flex-col gap-5 mt-8 text-gray-200">
                <div className="flex items-center gap-2">
                  <FiPhoneOutgoing size={19} />
                  <span>+251 11 123 4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <MdOutlineAttachEmail size={22} />
                  <span>help@bidspot.pro.et</span>
                </div>
                <div className="flex items-center gap-2">
                  <IoLocationOutline size={22} />
                  <span>Mexico, Addis Ababa</span>
                </div>
              </ul>
              <div className="flex items-center mt-5 justify-between">
                <ProfileCard className="bg-white">
                  <AiOutlineYoutube size={22} />
                </ProfileCard>
                <ProfileCard className="bg-white">
                  <FaInstagram size={22} />
                </ProfileCard>
                <ProfileCard className="bg-white">
                  <CiTwitter size={22} />
                </ProfileCard>
                <ProfileCard className="bg-white">
                  <CiLinkedin size={22} />
                </ProfileCard>
              </div>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
};
