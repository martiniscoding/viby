import React from 'react'
import { IoHome } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { LuMessageSquareMore } from "react-icons/lu";

function RigthBar() {
  const navigate = useNavigate()
  return (
    <div className='border-r border-white min-h-screen text-white ml-3 mr-2'>
        <div className='text-xl font-bold mt-4' >
            Vibezam
        </div>
        <div className='flex flex-col gap-2  mt-7 '>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Home</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Search</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Explore</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Loops</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold ' onClick={()=>{
            navigate("/inbox")
          }}>
            <LuMessageSquareMore  className='size-6'></LuMessageSquareMore>
            <p>Messages</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Notification</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Create</p>
          </div>
          <div className='flex gap-3 items-center my-2 font-bold text-'>
            <IoHome  className='size-5'/>
            <p>Profile</p>
          </div>
          
          
          
        </div>
    </div>
  )
}

export default RigthBar