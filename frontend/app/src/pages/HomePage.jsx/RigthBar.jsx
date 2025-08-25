import React from 'react'
import { useNavigate } from 'react-router-dom'

function RigthBar() {
  const navigate = useNavigate()
  return (
    <div>
      <div className='text-xl ml-5 fixed top-6 font-bold '>
            <button className='bg-white w-[100px] rounded fixed right-20 ' onClick={
                ()=>{
                    navigate("/profile")
                }
            }>Profile</button>
        </div>
    </div>
  )
}

export default RigthBar