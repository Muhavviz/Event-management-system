import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../config/axios";


export const fetchMyRsvps = createAsyncThunk(
    'rsvps/fetchMyRsvps',
    async () =>{
        const response = await axios.get('/api/rsvp',{headers:{Authorization:localStorage.getItem('token')}});
        return response.data
    }
)

export const updateRsvp =  createAsyncThunk(
    'rsvps/updateRsvp',
    async({eventId,status}) => {
        try {
            const response = await axios.post('/api/rsvp',{eventId,status},{headers:{Authorization:localStorage.getItem('token')}})
            return response.data.rsvp
        } catch (err) {
            window.alert('something went wrong!')
        }
    }
)

const rsvpSlice = createSlice({
    name:'rsvps',
    initialState:{
        items:[]
    },
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(fetchMyRsvps.fulfilled,(state,action) => {
            state.items = action.payload
        })
        .addCase(updateRsvp.fulfilled,(state,action) => {
            const existingIndex = state.items.findIndex(item => item.event._id === action.payload.event)

            if(existingIndex !== -1){
                state.items[existingIndex].status = action.payload.status
            }else{

            }
        })
    }
})

export default rsvpSlice.reducer