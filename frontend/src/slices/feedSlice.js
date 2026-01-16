import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../config/axios";


export const fetchFeed = createAsyncThunk(
    'feed/fetchFeed',
    async () => {
        const response = await axios.get('/api/events/feed',{headers:{Authorization:localStorage.getItem('token')}});
        return response.data;
    }
)

const feedSlice = createSlice({
    name:'feed',
    initialState:{
        events:[]
    },
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(fetchFeed.fulfilled, (state,action) => {
            state.events = action.payload
        }) 
    }
})

export default feedSlice.reducer;