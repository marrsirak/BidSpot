import { useDispatch, useSelector } from "react-redux"
import { getuserProfile, selectIsLoggedIn } from "../redux/features/authSlice"
import { useEffect, useState } from "react"

export const UseUserProfile = () => {

    const dispatch = useDispatch();
    const isLoggedIn = useSelector(selectIsLoggedIn);
    const { user, isloading } = useSelector((state) => state.auth);
    const [ role, setRole ] = useState(null);

    useEffect(() => {
        if (isLoggedIn && !isloading && !user) {
            
            dispatch(getuserProfile())
        }else if (user) {
            setRole(user.role)
        }else if (!user && !isloading){
            const localRole = JSON.parse(localStorage.getItem("user"))?.role;
            setRole(localRole || null);  // Set role from localStorage if available
        }
    }, [dispatch, isLoggedIn, isloading, user]);

    // useEffect(() => {
    //     if (user) {
    //         setRole(user.role)
    //     }
    // }, [user]);

    return { role, isLoggedIn, isloading }
};