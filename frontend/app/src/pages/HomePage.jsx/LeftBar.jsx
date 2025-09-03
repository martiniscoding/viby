import React, { useEffect, useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import Logo from '../../assets/logo.jpg'
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setAllusers } from '../../redux/userSlice';
import GetCurrentUser from '../../hooks/GetCurrentUser';
import { useNavigate } from 'react-router-dom';
function LeftBar() {
    const navigate = useNavigate()
    const dispatch= useDispatch()
    GetCurrentUser()
     const {userData}= useSelector((state)=>{
        return state.user
     })
    const {allUsers}= useSelector(
        (state)=>{
            return state.user
        }
    )
    
    const user = useSelector((state)=>{
        return state.user
    })

    useEffect(
        ()=>{
            try{
                const fetchAllusers = async ()=>{
                const res = await axios.get("http://localhost:8000/api/user/allusers",
                    {
                        withCredentials:true
                    }
                )
                if(res.data.success){
                    console.log(res.data.allusers)
                    dispatch(setAllusers(res.data.allusers))
                }
            }
            fetchAllusers()
            }
            catch(error){
                console.log(error.message)
            }
        },[userData]
    )

    const handleLogout= async ()=>{
        try{
            const res = await axios.post("http://localhost:8000/api/auth/signout")
        if(res.data.success){
            navigate("/signin")
        }
        }
        catch(e){
            console.log(e.message)
        }
    }
  return (
    <div className='h-screen flex flex-col  '>
        <div className='flex justify-between'> 
            <img src={Logo} alt="" className='size-20' />
            <FaRegHeart className='text-white mt-5 size-8'></FaRegHeart>
        </div>
        <div className=' h-20 flex justify-between mt-4 border-b border-zinc-400 '>
            <div className='flex '>
                <img src={user.userData.photo.url} className='size-15 rounded-full' alt="" />
                <div className='text-white ml-2'>
                    <p className='text-white text-2xl '>{user.userData.userName}</p>
                    <p className='text'>{user.userData.name}</p>
                </div>
            </div>
            <div className='flex items-center justify-between'>
                <button onClick={handleLogout} className='text-blue-500 mb-3'>Logout</button>

            </div>
        </div>
        <div className='text-white mt-3 py-3'>
            <p className='mb-3 text-xl '>Suggested Users</p>
            <div className='mt-4'>
                {
                    allUsers.length>0?
                    (
                        
                  allUsers.map(
                        (users)=>{
                            return (
                                   <div className='flex justify-between border-b mt-4 border-zinc-400  ' key={users._id}>
                                    <div className='flex gap-3' >
                                        <img src={users.photo.url} alt="" className='size-10 rounded-full' />

                                    <div className=''>
                                            <div>{users.userName}</div>
                                            <div>{users.name}</div>
                                    </div>
                                    </div>
                                    <div>
                                    <button className='bg-white font-medium  text-black px-[15px] py-[5px] rounded-xl '>Follow</button>
                                    </div>
                                   </div>
                                
                            )
                        }
                    )
                
                    ):(
                        <div>
                            Welcome my first User 
                        </div>
                    )
                    
                }

            </div>
        </div>
        

    </div>
  )
}

export default LeftBar