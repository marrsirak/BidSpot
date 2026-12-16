import { Body, Caption, Container, PrimaryButton, ProfileCard, Title } from "../../router";
import { IoIosSearch } from "react-icons/io";
import { AiOutlinePropertySafety } from "react-icons/ai";
import PropTypes from "prop-types";
import { CiCirclePlus } from "react-icons/ci";
import { selectIsLoggedIn } from "../../redux/features/authSlice";
import { useSelector } from "react-redux";
export const User1 = "https://cdn-icons-png.flaticon.com/128/6997/6997662.png";
export const User2 = "https://cdn-icons-png.flaticon.com/128/236/236832.png";
export const User3 = "https://cdn-icons-png.flaticon.com/128/236/236831.png";
export const User4 = "https://cdn-icons-png.flaticon.com/128/1154/1154448.png";

export const Hero = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  return (
    <>
      <section className="hero bg-black py-8">
        <Container className="flex items-center justify-between md:flex-row flex-col">
          <div className="w-full md:w-1/2 text-white pr-12">
            <Title level={3} className="text-white">
              Welcome to BidSpot – Discover, Bid, Win!
            </Title>
            <Body className="leading-7 text-gray-200 my-8">
              Unleash the power of smart deals, exclusive auctions, and unbeatable opportunities. Find extraordinary items, make competitive bids, and take home the win. Your journey to incredible deals starts here!
            </Body>
            <div className="flex gap-4 mt-6">
            <button
  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black font-bold text-lg px-6 py-3 rounded-lg shadow-lg transition duration-300"
  onClick={() => window.location.href = "/services"}
>
  Learn More <span className="ml-2">&#8594;</span>
</button>

{!isLoggedIn && (
  <button
    className="bg-white text-black border-2 border-transparent hover:border-white hover:bg-black hover:text-white font-bold text-lg px-6 py-3 rounded-lg shadow-lg transition duration-300"
    onClick={() => window.location.href = "/register"}
  >
    Get Started
  </button>
)}
</div>

            <div className="flex items-center gap-8 my-8">
              <div>
                <Title level={4} className=" text-white">
                  482M
                </Title>
                <Body className="leading-7 text-gray-200">Total Product</Body>
              </div>
              <div>
                <Title level={4} className=" text-white">
                  796M
                </Title>
                <Body className="leading-7 text-gray-200">Total Auction</Body>
              </div>
              <div>
                <Title level={4} className=" text-white">
                  100+
                </Title>
                <Body className="leading-7 text-gray-200">Total Category</Body>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 my-16 relative py-16">
            <img src="../images/home/hero-1.png" alt="" />
            <div className="horiz-move absolute md:top-28 top-8 left-0">
              <Box title="Proof of quality" desc="Lorem Ipsum Dolar Amet" />
            </div>
            <div className="horiz-move absolute bottom-72 right-0">
              <Box title="Safe and secure" desc="Lorem Ipsum Dolar Amet" />
            </div>

            <div className="px-5 py-4 bg-white shadow-md flex items-center gap-5 rounded-xl ml-5 -mt-5 vert-move w-1/2">
              <Title>10M+ Happy Client</Title>
              <div className="flex items-center">
                <ProfileCard className="border-2 border-white">
                  <img src={User1} alt="User1" className="w-full h-full object-cover" />
                </ProfileCard>
                <ProfileCard className="border-2 border-white -ml-4">
                  <img src={User2} alt="User1" className="w-full h-full object-cover" />
                </ProfileCard>
                <ProfileCard className="border-2 border-white -ml-4">
                  <img src={User3} alt="User1" className="w-full h-full object-cover" />
                </ProfileCard>
                <ProfileCard className="border-2 border-white -ml-4">
                  <img src={User4} alt="User1" className="w-full h-full object-cover" />
                </ProfileCard>

                <ProfileCard className="border-2 border-white -ml-4">
                  <CiCirclePlus size={27} />
                </ProfileCard>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <div className="bg-white w-full py-16 -mt-10 rounded-t-[40px]"></div>
    </>
  );
};

// eslint-disable-next-line no-unused-vars -- kept for the upcoming hero search bar
const SearchBox = () => {
  return (
    <>
      <form className="">
        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-800 sr-only">
          Search
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 start-2 flex items-center ps-3 pointer-events-none">
            <IoIosSearch color="black" size={25} />
          </div>
          <input type="search" id="default-search" className="block shadow-md w-full p-6 ps-16 text-sm text-gray-800 rounded-full bg-gray-50 outline-none" placeholder="Search product..." />
          <PrimaryButton className="absolute end-2.5 bottom-2 bg-black text-white">Search</PrimaryButton>
        </div>
      </form>
    </>
  );
};

const Box = ({ title, desc }) => {
  return (
    <>
      <div className="px-5 py-4 bg-white shadow-md flex items-center gap-5 rounded-xl w-auto">
        <div className="w-14 h-14 bg-green_100 flex items-center justify-center rounded-full">
          <AiOutlinePropertySafety size={27} className="text-primary" />
        </div>
        <div>
          <Title>{title}</Title>
          <Caption>{desc}</Caption>
        </div>
      </div>
    </>
  );
};

Box.propTypes = {
  title: PropTypes.any,
  desc: PropTypes.any,
};
