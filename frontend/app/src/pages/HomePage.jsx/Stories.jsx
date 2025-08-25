import React from 'react'
import { useSelector } from 'react-redux'
import { FaPlus } from "react-icons/fa";

function Stories() {
    const {userData} = useSelector((state)=>{
        return state.user
    })
    const {allUsers}= useSelector((state)=>{
        return state.user
    })
  return (
    <div className='flex gap-2 overflow-x-auto scrollbar-hide scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent p-2'>
    <div className='relative shrink-0'>
        <img src={userData.photo.url} className='rounded-full size-20' alt="" />
        <FaPlus className='absolute bottom-5 right-2 text-white'></FaPlus>
        <div className='text-white flex items-center justify-center'>
            {userData.name}
        </div>
    </div>

    {allUsers.map((user, i) => (
        <div key={i} className="shrink-0">
            <img src={user.photo.url} className='rounded-full size-20' alt="" />
            <div className='text-white flex items-center justify-center truncate'>
            {user.name}
        </div>
        </div>
    ))}
</div>

  )
}

export default Stories