import { configureStore } from "@reduxjs/toolkit";
import apiMiddleware from "./src/redux/slices/apiMiddleware";
import authReducer from "./src/redux/slices/authSlice";
import chatReducer from "./src/redux/slices/chatSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        chat: chatReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiMiddleware),
});

export default store;
