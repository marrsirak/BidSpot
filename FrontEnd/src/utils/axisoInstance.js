import Cookies from "js-cookie";
import axios from "axios";

const instance = axios.create({
  baseURL: "https://bidspot-br23.onrender.com/api",
});

instance.defaults.headers.common["Authorization"] =
  Cookies.get("token") || "ftyftyf";

//   generateToken(user._id)

export default instance;

export const baseURL = "https://bidspot-br23.onrender.com/api";
