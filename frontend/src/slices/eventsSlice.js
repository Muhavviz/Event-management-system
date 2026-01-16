import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../config/axios";

export const fetchEvents = createAsyncThunk(
    '/events/fetchEvents',
    async() => {
        const res = await axios.get('/api/event/dashboard',{headers:{Authorization:localStorage.getItem('token')}});
        return res.data;
    }
)

export const deleteEvent = createAsyncThunk(
    'events/delete',async(eventId,) =>{
        try {
            await axios.delete(`/api/event/${eventId}`,{headers:{Authorization:localStorage.getItem('token')}})
            return eventId
        } catch (err) {
            console.log(err)
            window.alert('something went wrong')
        }
    }
)

const eventsSlice = createSlice({
    name:'event',
    initialState:{
        items:[]
    },
    reducers:{},
    extraReducers: (builder) => {
        builder
            .addCase(fetchEvents.fulfilled, (state,action) => {
                state.items = action.payload;
            })
            .addCase(deleteEvent.fulfilled,(state,action) =>{
                state.items = state.items.filter( item => item.event._id != action.payload)
            })
    }
})

export default eventsSlice.reducer