import Cookies from 'js-cookie';
import axios from "axios";
// const jwt = require("jsonwebtoken");
// baseURL: "https://gateway.bisrattv.com/api",

const instance = axios.create({
  baseURL: "http://localhost:5000/api",
});

instance.defaults.headers.common["Authorization"] =
    Cookies.get('token')||"ftyftyf";

//   generateToken(user._id)

export default instance;

export const baseURL = "http://localhost:5000/api";
