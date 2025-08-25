import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUserdata } from '../redux/userSlice'

function GetCurrentUser() {
    const dispatch = useDispatch()
useEffect(
    ()=>{
        const fetchUser = async()=>{
            try{
                const res = await axios.get("http://localhost:8000/api/user/current",
                    {
                        withCredentials:true
                    }
                )
                if(res.data.success){
                    dispatch(setUserdata(res.data.user))
                }

            }
            catch(error){
              console.log(error.message)
          }
        }
        fetchUser()  

    }
,[])
}

export default GetCurrentUser