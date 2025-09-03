import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function getAllUsers() {
    const dipatch = useDispatch()
    const message = useSelector((state)=>{
        return state.message
    })
  useEffect(()=>{
    const fetchUsers = async ()=>{
        try{
            const res = await axios.get("http://localhost:8000/api/user/allusers" , {withCredentials: true })

        }
        catch(e){
            console.log(e.message)
        }
    }

  }, [message.selectedUser])
}

export default getAllUsers