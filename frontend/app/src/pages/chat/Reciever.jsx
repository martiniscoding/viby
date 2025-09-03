import React from 'react'
import { useSelector } from 'react-redux'

function Reciever({mess}) {
    const message = useSelector((state)=>{
        return state.message
    })
  return (
    <div className='fixed left-100 bg-yellow-200 flex flex-col '>
        
           {mess.message} 
        
    </div>
  )
}

export default Reciever