import  axios from "../../utils/axisoInstance";

const placeBid = async (price, productId) => {
    const response = await axios.post(`/bidding`, {price, productId}, {
        withCredentials: true,
    });
    return response.data;
};

const fetchBiddingHistory = async (id) => {
    const response = await axios.get(`/bidding/${id}`);
    return response.data;
};

const sellProductsByUser = async (productId) => {
    const response = await axios.post(`/bidding/sell`, productId,{
        withCredentials: true,
    });
    return response.data;
};

const biddingService = {
    placeBid,
    fetchBiddingHistory,
    sellProductsByUser,
};

export default biddingService;