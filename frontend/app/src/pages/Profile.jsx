import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setProfile } from '../redux/userSlice'
import { setUserdata } from '../redux/userSlice'
import GetCurrentUser from '../hooks/GetCurrentUser'
import { Link, useNavigate } from 'react-router-dom'

function Profile() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {userData}= useSelector((state)=>{
        return state.user
    })
    
    useEffect(
        ()=>{
            const fetchProfile= async()=>{
                const res = await axios.get(`http://localhost:8000/api/user/profile/${userData.userName}`)
                dispatch(setProfile(res.data.user))
            }

        },[]
    )
  return (
    <div className='p-4 w-screen h-screen bg-black   text-white'>
        <div className='text-xl ml-5 fixed top-6 font-bold '>
            <button onClick={
                ()=>{
                    navigate(-1)
                }
            }>Back</button>
        </div>
        <div className='text-white flex justify-center items-center'>
            {userData.userName}
        </div>
        <div className='flex justify-between mx-150  mt-5'>
            <img src={userData.photo.url} className='size-40 rounded-full' alt="" />
            <div className='mr-30 font-myfont text-white '>
                <p className='text-2xl'>{userData.name}</p>
                <p>{userData.userName}</p>
            </div>
            
        </div>
        <div className='flex items-center justify-center gap-10 mt-10' >
            <div className=' items-center justify-center flex flex-col'>
                <p>{userData.posts.length}</p>
                <p>POST</p>
            </div>
            <div className=' items-center justify-center flex flex-col'>
                <p>{userData.followers.length}</p>
                <p>FOLLOWERS</p>
            </div>
            <div className=' items-center justify-center flex flex-col'>
                <p>{userData.following.length}</p>
                <p>FOLLOWING</p>
            </div>
        </div>
        <Link to='/editprofile' className='flex items-center justify-center'>
           <button className='bg-white text-black rounded-xl font-semibold shadow-xl w-[150px]'>Edit profile </button>

        </Link>

    </div>
  )
}

export default Profile