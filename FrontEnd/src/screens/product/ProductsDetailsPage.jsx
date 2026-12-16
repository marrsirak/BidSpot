import { Body, Caption, Container, DateFormatter, Loader, Title } from "../../router";
import { IoIosStar, IoIosStarHalf, IoIosStarOutline } from "react-icons/io";
import { commonClassNameOfInput } from "../../components/common/Design";
import { AiOutlinePlus } from "react-icons/ai";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getProduct } from "../../redux/features/productSlice";
import { fetchBiddingHistory, placeBid } from "../../redux/features/biddingSlice";
import { toast } from "react-toastify";

export const ProductsDetailsPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { product, isLoading } = useSelector((state) => state.product);
  const { history } = useSelector((state) => state.bidding);

  const [rate, setRate] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  const [timer, setTimer] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Fetch product details
  useEffect(() => {
    dispatch(getProduct(id))
      .unwrap()
      .then((data) => console.log("Product fetched successfully:", data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [dispatch, id]);

  // Fetch bidding history if the product is not sold out
  useEffect(() => {
    if (product && !product.isSoldout) {
      dispatch(fetchBiddingHistory(id));
    }
  }, [dispatch, id, product]);

  // Set rate based on bidding history or product price
  useEffect(() => {
    setRate((prevRate) => {
      // Preserve user-modified rate; only initialize if not changed
      if (prevRate !== 0) return prevRate;
  
      // Calculate initial rate from history or product price
      const highestBid = history?.length > 0 
        ? Math.max(...history.map((bid) => bid.price)) 
        : product?.price || 0;
  
      return highestBid;
    });
  }, [history, product]);

  useEffect(() => {
    if (product?.auctionEndTime) {
      const countdownTarget = new Date(product.auctionEndTime).getTime(); // Use auctionEndTime from product
  
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const timeLeft = countdownTarget - now;
  
        if (timeLeft <= 0) {
          clearInterval(interval); // Stop the countdown when it hits zero
        } else {
          setTimer({
            days: Math.floor(timeLeft / (1000 * 60 * 60 * 24)),
            hours: Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((timeLeft % (1000 * 60)) / 1000),
          });
        }
      }, 1000);
  
      return () => clearInterval(interval); // Clean up the interval on component unmount
    }
  }, [product]);  

  const incrementBid = () => {
    if (!product || product.minBidGap <= 0) {
      toast.error("Invalid bid configuration");
      return;
    }
  
    setRate((prevRate) => {
      // Get current highest bid dynamically
      prevRate = Number(prevRate);
      const currentHighestBid = history?.length > 0 
        ? Math.max(...history.map(bid => bid.price)) 
        : product.price;
  
      // Calculate minimum valid bid
      const newRate = currentHighestBid + product.minBidGap;
      
      // Round to 2 decimals and ensure it's higher than previous rate
      return Number(Math.max(newRate, prevRate + product.minBidGap).toFixed(2));
    });
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const save = async (e) => {
    e.preventDefault();
  
    if (!product || product.minBidGap <= 0) {
      toast.error("Invalid bid configuration");
      return;
    }
  
    // Get current highest bid dynamically
    const currentHighestBid = history?.length > 0 
      ? Math.max(...history.map(bid => bid.price)) 
      : product.price;
  
    // Calculate minimum valid bid
    const minValidBid = currentHighestBid + product.minBidGap;
    const roundedMinBid = Number(minValidBid.toFixed(2));
  
    // Validate bid
    if (rate < roundedMinBid) {
      return toast.error(`Bid must be at least ${roundedMinBid} (${product.minBidGap} above highest bid)`);
    }
  
    // Submit bid
    const formData = {
      price: rate,
      productId: id,
    };
  
    try {
      await dispatch(placeBid(formData)).unwrap();
      toast.success("Bid Successful!")
      dispatch(fetchBiddingHistory(id)); // Refresh bid
    } catch (error) {
      console.log(error);
      toast.error("Failed to place bid");
    }
  };

  if (isLoading) {
    return <Loader />;
  }

// Return your JSX code below this point

  return (
    <>
      <section className="pt-24 px-8">
        <Container>
          <div className="flex justify-between gap-8">
            <div className="w-1/2">
              <div className="h-[70vh] p-1">
                <img src={product?.image?.filePath} alt="" className="w-full h-full object-cover rounded-xl" />
              </div>
            </div>
            <div className="w-1/2">
              <Title level={2} className="capitalize">
                {product?.title}
              </Title>
              <div className="flex gap-5">
                <div className="flex text-black ">
                  <IoIosStar size={20} />
                  <IoIosStar size={20} />
                  <IoIosStar size={20} />
                  <IoIosStarHalf size={20} />
                  <IoIosStarOutline size={20} />
                </div>
                <Caption className="!text-black">(2 customer reviews)</Caption>
              </div>
              <br />
              <Body>{product?.description.slice(0, 170)}...</Body>
              <br />
              <Caption className="!text-black">Item condition: New</Caption>
              <br />
              <Caption className="!text-black">Item Verified : {product?.isVerify ? "Yes" : "No"}</Caption>
              <br />
              <Caption className="!text-black">Time left:</Caption>
              <br />
              <div className="flex gap-8 text-center">
                <div className="p-5 px-10 shadow-s1">
                  <Title level={4}>{timer.days}</Title>
                  <Caption className="!text-black">Days</Caption>
                </div>
                <div className="p-5 px-10 shadow-s1">
                  <Title level={4}>{timer.hours}</Title>
                  <Caption className="!text-black">Hours</Caption>
                </div>
                <div className="p-5 px-10 shadow-s1">
                  <Title level={4}>{timer.minutes}</Title>
                  <Caption className="!text-black">Minutes</Caption>
                </div>
                <div className="p-5 px-10 shadow-s1">
                  <Title level={4}>{timer.seconds}</Title>
                  <Caption className="!text-black">Seconds</Caption>
                </div>
              </div>
              <br />
              <Title className="flex items-center gap-2">
                Auction ends:
                <Caption className="!text-black"><DateFormatter date={product?.auctionEndTime}/></Caption>
              </Title>
              <Title className="flex items-center gap-2 my-5">
                Timezone: <Caption className="!text-black">UTC 0</Caption>
              </Title>
              <Title className="flex items-center gap-2 my-5">
                Starting Price:<Caption className="!text-black">{product?.price}</Caption>
              </Title>
              <Title className="flex items-center gap-2">
                Current bid:<Caption className="!text-black">{rate}</Caption>
              </Title>
              <div className="p-5 px-10 shadow-s3 py-8">
                <form onSubmit={save} className="flex gap-3 justify-between">
                  <input className={`${commonClassNameOfInput} border-2 border-black`} type="number" name="price" value={rate} onChange={(e) => setRate(e.target.value)} min={product?.price}/>
                  <button type="button" onClick={incrementBid} className="bg-gray-100 rounded-md px-5 py-3 border-2 border-black">
                    <AiOutlinePlus />
                  </button>
                  <button
                    type="submit"
                    className={`py-3 px-8 rounded-lg border-2 border-black transition duration-300 ease-in-out
                      ${
                        product?.isSoldout || !product?.isVerify || product?.isClosed
                          ? "bg-gray-400 text-gray-700 cursor-not-allowed border-gray-400"
                          : "bg-black text-white hover:bg-white hover:text-black"
                      }`}
                    disabled={product?.isSoldout || !product?.isVerify || product?.isClosed}
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="details mt-8">
            <div className="flex items-center gap-5">
              <button className={`rounded-md px-10 py-4 text-black shadow-s3 ${activeTab === "description" ? "bg-black text-white" : "bg-white"}`} onClick={() => handleTabClick("description")}>
                Description
              </button>
              <button className={`rounded-md px-10 py-4 text-black shadow-s3 ${activeTab === "auctionHistory" ? "bg-black text-white" : "bg-white"}`} onClick={() => handleTabClick("auctionHistory")}>
                Auction History
              </button>
              {/* <button className={`rounded-md px-10 py-4 text-black shadow-s3 ${activeTab === "reviews" ? "bg-green text-white" : "bg-white"}`} onClick={() => handleTabClick("reviews")}>
                Reviews(2)
              </button>
              <button className={`rounded-md px-10 py-4 text-black shadow-s3 ${activeTab === "moreProducts" ? "bg-green text-white" : "bg-white"}`} onClick={() => handleTabClick("moreProducts")}>
                More Products
              </button> */}
            </div>

            <div className="tab-content mt-8">
              {activeTab === "description" && (
                <div className="description-tab shadow-s3 p-8 rounded-md">
                  <Title level={4}>Description</Title>
                  <br />
                  <Caption className="!text-black">
                    {product?.description}
                  </Caption>
                  <br />
                  <Title level={4}>Product Overview</Title>
                  <div className="flex justify-between gap-5">
                    <div className="mt-4 capitalize w-1/2">
                      <div className="flex justify-between border-b py-3">
                        <Title>category</Title>
                        <Caption className="!text-black">{product?.category}</Caption>
                      </div>
                      <div className="flex justify-between border-b py-3">
                        <Title>height</Title>
                        <Caption className="!text-black">{product?.height} (cm)</Caption>
                      </div>
                      <div className="flex justify-between border-b py-3">
                        <Title>length</Title>
                        <Caption className="!text-black">{product?.lengthpic} (cm)</Caption>
                      </div>
                      <div className="flex justify-between border-b py-3">
                        <Title>width</Title>
                        <Caption className="!text-black">{product?.width} (cm)</Caption>
                      </div>
                      <div className="flex justify-between border-b py-3">
                        <Title>weight</Title>
                        <Caption className="!text-black">UNDEFINED</Caption>
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <Title>medium used</Title>
                        <Caption className="!text-black">{product?.mediumused}</Caption>
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <Title>Starting Price</Title>
                        <Caption className="!text-black">ETB {product?.price}</Caption>
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <Title>Sold out</Title>
                        {product?.isSoldout ? <Caption className="!text-black">Closed</Caption> : <Caption className="!text-black">Live</Caption>}
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <Title>verify</Title>
                        {product?.isVerify ? <Caption className="!text-black">Yes</Caption> : <Caption className="!text-black">No</Caption>}
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <Title>Create At</Title>
                        <Caption className="!text-black">
                          <DateFormatter date={product?.createdAt}/>
                        </Caption>
                      </div>
                      <div className="flex justify-between py-3">
                        <Title>Update At</Title>
                        <Caption className="!text-black">
                          <DateFormatter date={product?.updatedAt}/>
                        </Caption>
                      </div>
                    </div>
                    <div className="w-1/2">
                      <div className="h-[70vh] p-1 bg-black rounded-xl">
                        <img src={product?.image?.filePath} alt="" className="w-full h-full object-cover rounded-xl" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "auctionHistory" && <AuctionHistory history={history}/>}
              {/* {activeTab === "reviews" && (
                <div className="reviews-tab shadow-s3 p-8 rounded-md">
                  <Title level={5} className=" font-normal">
                    Reviews
                  </Title>
                  <hr className="my-5" />
                  <Title level={5} className=" font-normal text-red-500">
                    Cooming Soon!
                  </Title>
                </div>
              )}
              {activeTab === "moreProducts" && (
                <div className="more-products-tab shadow-s3 p-8 rounded-md">
                  <h1>More Products</h1>
                </div>
              )} */}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
export const AuctionHistory = ({history}) => {
  return (
    <>
      <div className="shadow-s1 p-8 rounded-lg">
        <Title level={5} className=" font-normal">
          Auction History
        </Title>
        <hr className="my-5" />
        {history?.length === 0 ? (
          <h2 className="m-2">No Bidding Record Found!</h2>
        ) : (

        <div className="relative overflow-x-auto rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th scope="col" className="px-6 py-5">
                  Date
                </th>
                <th scope="col" className="px-6 py-3">
                  Bid Amount(ETB)
                </th>
                <th scope="col" className="px-6 py-3">
                  User
                </th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => (
                <tr className="bg-white border-b hover:bg-gray-50" key={index}>
                <td className="px-6 py-4">
                  <DateFormatter date={item?.updatedAt}/>
                </td>
                <td className="px-6 py-4">ETB{item?.price}</td>
                <td className="px-6 py-4">{item?.user?.name}</td>
              </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </>
  );
};
