import { configureStore } from "@reduxjs/toolkit";
import eventsReducer from '../slices/eventsSlice'
import feedReducer from '../slices/feedSlice'
import rsvpReducer from '../slices/rsvpSlice'
const store = configureStore({
    reducer:{
        events:eventsReducer,
        feed:feedReducer,
        rsvps:rsvpReducer
    }
})

export default store;