import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        userData : null,
        allUsers:[],
        profile:null
    },
    reducers:{
        setUserdata: (state,action)=>{
            state.userData= action.payload
        },
        setAllusers: (state,action)=>{
            state.allUsers= action.payload
        },
        setProfile: (state,action)=>{
            state.profile= action.payload
        }


    }
})


export const {setUserdata , setAllusers , setProfile}= userSlice.actions
export default userSlice.reducer

