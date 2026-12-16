import Cookies from 'js-cookie';
import { BACKEND_URL } from "../../utils/url";
import  axios from "../../utils/axisoInstance";

export const AUTH_URL = `${BACKEND_URL}/users`;

const register = async (userData) => {
    const response = await axios.post(`users/register`, userData, {
        withCredentials: true,
    });  // Correct URL concatenation
    return response.data;
};

const login = async (userData) => {
    const response = await axios.post(`/users/login`, userData, {
        withCredentials: true,
    });
    return response.data;
};

const logout = async () => {
    const response = await axios.get(`/users/logout`, {
        withCredentials: true 
    });
    return response.data.message;
};

const getLogInStatus = async () => {
    const response = await axios.get(`users/loggedin`);  // Correct URL concatenation
    return response.data;
};

const getuserProfile = async () => {
    const token = Cookies.get('token');
    if (!token) throw new Error("No token provided");
    const response = await axios.get(`/users/getuser`, {
        withCredentials: true
    });
    return response.data;
};

const loginUserAsSeller = async (useData) => {
    const response = await axios.post(`users/seller`, useData, {
        withCredentials: true,
    });  // Correct URL concatenation
    return response.data;
};

const getUserIncome = async () => {
    const token = Cookies.get('token'); // Retrieve user from localStorage
    if (!token) throw new Error("No token provided");
    const response = await axios.get(`/users/sell-amount`, {
        withCredentials: true
    });
    return response.data;
};

//only accessible by admin users
const getIncome = async () => {
    const token = Cookies.get('token'); // Retrieve user from localStorage
    if (!token) throw new Error("No token provided");
    const response = await axios.get(`/users/estimate-income`, {
        withCredentials: true
    });
    return response.data;
};

const getAllUser = async () => {
    const token = Cookies.get('token'); // Retrieve user from localStorage
    if (!token) throw new Error("No token provided");
    const response = await axios.get(`/users/users`, {
        withCredentials: true
    });
    return response.data;
};

const authService = {
    register,
    login,
    logout,
    getLogInStatus,
    getuserProfile,
    loginUserAsSeller,
    getUserIncome,
    getIncome,
    getAllUser,
};

export default authService;
