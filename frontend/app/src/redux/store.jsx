import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import postSlice from "./postSlice"
import messageSlice from './MessageSlice'
import socketSlice from "./socketslice"
export const store = configureStore({
    reducer:{
        user : userSlice,
        post: postSlice,
        message:messageSlice,
        socket:socketSlice
    }

})