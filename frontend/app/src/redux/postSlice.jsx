import { createSlice } from "@reduxjs/toolkit";
 const postSlice = createSlice({
    name:"post",
    initialState:{
        postData:[],
        allPost:[]
    },
    reducers:{
      setPostData : (state,action)=>{
        state.postData= [...state.postData, ...action.payload]
      },
      setAllPost: (state,action)=>{
        state.allPost= [...action.payload]
      }
    }
})

export const {setPostData, setAllPost} = postSlice.actions
export default postSlice.reducer