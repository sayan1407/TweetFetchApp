import { configureStore } from "@reduxjs/toolkit";
import { tweetApi } from "../Api/tweetApi";
import userIdReducer from "./userIdSlice";

export const store = configureStore({
    reducer: {
            [tweetApi.reducerPath]: tweetApi.reducer,
            userId : userIdReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(tweetApi.middleware)



})