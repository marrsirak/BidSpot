import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"; // Correct
import authService from "../services/authFeature";
import { toast } from "react-toastify";

const initialState = {
    user: JSON.parse(localStorage.getItem("user")) || null,
    users: [],
    income: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    isLoggedIn: !!localStorage.getItem("user"), // added part here too
    message: "",
};


export const register = createAsyncThunk("auth/register" , async(userData,thunkAPI) => {
    try {
        const response = await authService.register(userData);
        localStorage.setItem("user" , JSON.stringify(response));
        return response;
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const login = createAsyncThunk("auth/login" , async(userData,thunkAPI) => {
    try {
        const response = await authService.login(userData);
        localStorage.setItem("user" , JSON.stringify(response));
        return response;
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const logout = createAsyncThunk("auth/logout" , async(_,thunkAPI) => {
    try {
        await authService.logout();
        localStorage.removeItem("user");
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const getLogInStatus = createAsyncThunk("auth/status" , async(_, thunkAPI) => {
    try {
        return await authService.getLogInStatus();
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const getuserProfile = createAsyncThunk("auth/profile" , async(_, thunkAPI) => {
    try {
        return await authService.getuserProfile();

    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const loginUserAsSeller = createAsyncThunk("auth/seller" , async(userData, thunkAPI) => {
    try {
        const response = await authService.loginUserAsSeller(userData);
        localStorage.setItem("user" , JSON.stringify(response));
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const getUserIncome = createAsyncThunk("auth/get-income" , async(_, thunkAPI) => {
    try {
        return await authService.getUserIncome();
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const getIncome = createAsyncThunk("auth/get-income-of-admin" , async(_, thunkAPI) => {
    try {
        return await authService.getIncome();
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const getAllUser = createAsyncThunk("auth/getallusers" , async(_, thunkAPI) => {
    try {
        return await authService.getAllUser();
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        RESET(state){
            state.isError = false;
            state.isSuccess = false;
            state.isLoading = false;
            state.message = "";
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(register.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(register.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = true;
            state.user = action.payload;
        })
        .addCase(register.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            state.user = null;
            toast.error(action.payload);
        })
        .addCase(login.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(login.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = true; // Ensure login state is updated
            state.user = action.payload;
            localStorage.setItem("user", JSON.stringify(action.payload)); // Persist user data
        })
        .addCase(login.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            state.user = null;
            toast.error(action.payload);
        })
        .addCase(loginUserAsSeller.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(loginUserAsSeller.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.user = action.payload;
            state.isError = true;
            toast.success("You Have Become A Seller!");
            localStorage.setItem("user", JSON.stringify(action.payload)); // Persist user data
        })
        .addCase(loginUserAsSeller.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            state.user = null;
            toast.error(action.payload);
        })
        .addCase(logout.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(logout.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = false;
            state.user = null;
            localStorage.removeItem("user"); // added part here
            toast.success = (action.payload);
        })
        .addCase(logout.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            toast.error(action.payload);
        })
        .addCase(getLogInStatus.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(getLogInStatus.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = action.payload;
        })
        .addCase(getLogInStatus.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
        })
        .addCase(getuserProfile.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(getuserProfile.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = true;
            state.user = action.payload;
            localStorage.setItem("user", JSON.stringify(action.payload));
        })
        .addCase(getuserProfile.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            localStorage.removeItem("user");
            state.isLoggedIn = true; //a change here
        })
        .addCase(getUserIncome.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(getUserIncome.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = true;
            state.income = action.payload?.income || action.payload;
        })
        .addCase(getUserIncome.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            state.isLoggedIn = true; //a change here
        })
        .addCase(getIncome.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(getIncome.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = true;
            state.income = action.payload?.income || action.payload;
        })
        .addCase(getIncome.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            state.isLoggedIn = true; //a change here
        })
        .addCase(getAllUser.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(getAllUser.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isLoggedIn = true;
            state.users = action.payload;
            state.totalUsers = action.payload?.length;
        })
        .addCase(getAllUser.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            state.isLoggedIn = true; //a change here
        });
    }
});

export const { RESET } = authSlice.actions

export const selectIsLoggedIn = state => state.auth.isLoggedIn
export const selectUser = state => state.auth.user
export const selectIsSuccess = state => state.auth.isSuccess

export default authSlice.reducer