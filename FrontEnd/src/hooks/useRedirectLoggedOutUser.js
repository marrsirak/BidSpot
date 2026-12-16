import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectIsLoggedIn } from "../redux/features/authSlice";

export const UseRedirectLoggedOutUser = () => {
    const navigate = useNavigate();
    const isLoggedIn = useSelector(selectIsLoggedIn);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!isLoggedIn && !user) {
            navigate("/login"); // Redirect only if not logged in
        }
    }, [isLoggedIn, navigate]);
};
