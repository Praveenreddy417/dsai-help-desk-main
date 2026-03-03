import { createSlice } from "@reduxjs/toolkit";
import { chatAi } from "../services/chatService";
// import { loginUser } from "../services/authService";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        user: null,
        loading: false,
        error: null,
    },
    // reducers: {
    //     logout: (state) => {
    //         state.user = null;
    //         localStorage.removeItem("token");
    //     },
    // },
    extraReducers: (builder) => {
        builder
            .addCase(chatAi.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(chatAi.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                // localStorage.setItem("token", action.payload.token);
            })
            .addCase(chatAi.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

// export const { logout } = chatSlice.actions;
export default chatSlice.reducer;
