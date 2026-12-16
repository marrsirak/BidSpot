import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import biddingService from "../services/bidService";
import { toast } from "react-toastify";

const initialState = {
    bidding: null,
    history: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: "",
};

export const placeBid = createAsyncThunk("bid/create" , async({price, productId}, thunkAPI) => {
    try {
        console.log("Placing bid with:", price, productId);
        return await biddingService.placeBid(price, productId);
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const fetchBiddingHistory = createAsyncThunk("bid/get" , async(productId, thunkAPI) => {
    try {
        return await biddingService.fetchBiddingHistory(productId);
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

export const sellProductsByUser = createAsyncThunk("bid/sell" , async(productId, thunkAPI) => {
    try {
        return await biddingService.sellProductsByUser(productId);
    } catch (error) {
        const errorMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString() || error;
        return thunkAPI.rejectWithValue(errorMessage);
    }
});

const biddingSlice = createSlice({
    name: "bidding",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(placeBid.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(placeBid.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isError = false;
            state.message = action.payload;
            //toast.success("Bid successful!");
        })
        .addCase(placeBid.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
            toast.error(action.payload);
        })
        .addCase(fetchBiddingHistory.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(fetchBiddingHistory.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isError = false;
            state.history = action.payload;
        })
        .addCase(fetchBiddingHistory.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
        })
        .addCase(sellProductsByUser.pending , (state) => {
            state.isLoading = true;
        })
        .addCase(sellProductsByUser.fulfilled , (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.isError = false;
            state.message = action.payload;
        })
        .addCase(sellProductsByUser.rejected , (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload;
        });
    },
});

export default biddingSlice.reducer; 