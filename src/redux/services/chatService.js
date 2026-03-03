import api from "/src/redux/services/config";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const chatAi = createAsyncThunk(
    "chat/chatAi",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post("http://localhost:8000/api/chat", credentials);
            console.log(response.data, "response");
            console.log(api, "apiii");
            return response.data;
        } catch (error) {
            console.error("Chat AI request failed:", error);
            return rejectWithValue(
                error.response?.data?.message || "Chat AI request failed"
            );
        }
    }
);