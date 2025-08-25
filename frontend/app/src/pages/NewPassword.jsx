import axios from 'axios'
import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import { Link, Links, useNavigate } from 'react-router-dom'
import { IoIosEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { ClipLoader } from 'react-spinners';
import SignIn from './SignIn';

function NewPassword() {
  const [loading, setLoading]= useState(false)
  
  const navigate = useNavigate()
   const [signUp , setSignUp]= useState({
   password:"",
   confirm:""
   })
  const handleFormChange= (e)=>{
    setSignUp(
      (prev)=>{
       return {
         ...prev,
        [e.target.name]:e.target.value
       }
      }
    )
    
  }

  const submitSignUp= async(e)=>{
    setLoading(true)
    e.preventDefault();
      try{
        const res= await axios.post("http://localhost:8000/api/auth/change", 
        {
          
         newpassword:signUp.password,
         confirmpass:signUp.confirm
        },
        {
           headers: { "Content-Type": "application/json" },
          withCredentials:true,
        },
        
      )
      setLoading(false)
      if(res.data.success){
        navigate("/signin")
        toast.success(res.data.msg)
    
      }
      
      }
      catch(e){
        setLoading(false)
        toast.error(e.response.data.msg)
      }

  }


  return (
    <div className='sm:h-screen w-screen flex '>
      
      <div className='bg-black w-1/2 flex items-center justify-center  text-white'>
        <div className='bg-white rounded-2xl text-black p-15 pr-10 pl-10  shadow-[0_0_50px_15px_#FF00FF80] relative'>
          {
            loading&& <ClipLoader className='absolute  top-35 left-40'></ClipLoader>
          }
           <h1 className='font-bold text-4xl  flex items-center justify-center tracking-tight   '>FORGOT PASSWORD?</h1>
           <form className='m-2' onSubmit={submitSignUp}>
            <div className='flex flex-col '>
             
 <div className='relative  w-full  '>
              <input type='text' className=' w-full p-1 m-3 border-2 border-black rounded-xl' placeholder='new password ' name='password' onChange={handleFormChange}/>
              <input type='text' className=' w-full p-1 m-3 border-2 border-black rounded-xl' placeholder='confirm password ' name='confirm' onChange={handleFormChange}/>
            </div>
             </div>
           
            <div className='flex items-center justify-center m-3'>
              <button className='bg-green-500 rounded-2xl border-2 border-black w-1/2 flex items-center justify-center'>Change password</button>
            </div>
           </form>



        </div>

      </div>
      <div className=' w-1/2'>
       <img className='w-full h-full' src="https://static.vecteezy.com/system/resources/previews/003/651/643/non_2x/v-letter-logo-icon-for-business-and-company-vector.jpg" alt="" />
      </div>

    </div>
  )
}

export default NewPassword