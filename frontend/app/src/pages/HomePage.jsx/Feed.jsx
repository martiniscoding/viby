import React from 'react'
import Stories from './Stories'
import Post from './Post'
import Navbar from './Navbar'

function Feed() {
  return (
    <div className='relative min-h-screen bg-black  '>
        <div className='h-25'>
            <Stories></Stories>
        </div>
        <div className='mt-10 flex items-center justify-center relative'>
            <Post></Post>
            
        </div>
        <div className=' fixed bottom-10 right-180 '>
            <Navbar ></Navbar>
        </div>
        
      
    </div>
  )
}

export default Feed