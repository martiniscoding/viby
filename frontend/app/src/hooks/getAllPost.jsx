import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setAllPost } from '../redux/postSlice'
import axios from 'axios'

function getAllPost() {
const dispatch = useDispatch()
   
    useEffect(()=>{
        const fetchAllPost = async()=>{
        const res= await axios.get("http://localhost:8000/api/post/getall",
            {
                withCredentials: true 
            }
        )
        console.log(res.data.allPost)
        dispatch(setAllPost(res.data.allpost))
    }
    fetchAllPost()
    },[])
}

export default getAllPost