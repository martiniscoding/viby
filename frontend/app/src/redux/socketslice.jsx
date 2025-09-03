import { createSlice } from "@reduxjs/toolkit";

const socketSlice = createSlice({
    name :"socekt",
    initialState:{
        socket:null,
        onlineUsers:null
    },
    reducers:{
        setSocket:(state,action)=>{
            state.socket = action.payload
        },
        setonlineusers: (state,action)=>{
            state.onlineUsers= action.payload
        }
    }
})

export const {setSocket, setonlineusers}=socketSlice.actions
export default socketSlice.reducer