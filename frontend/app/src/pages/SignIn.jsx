import axios from 'axios'
import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import { Link, Links, useNavigate } from 'react-router-dom'
import { IoIosEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { ClipLoader } from 'react-spinners';
import { useDispatch, useSelector } from 'react-redux';
import { setUserdata } from '../redux/userSlice';

function SignIn() {
  const dispatch = useDispatch()
  const user= useSelector((state)=>{
    return state.user
  })
  const [loading, setLoading]= useState(false)
  const [showPass, setShowPass]= useState(false)
    const showPassword=()=>{
      setShowPass(
        !showPass
      )
    }
  const navigate = useNavigate()
   const [signUp , setSignUp]= useState({
    "username":"",
    "password":""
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
        const res= await axios.post("http://localhost:8000/api/auth/signin", 
        {
          userName:signUp.username,
          password:signUp.password

        },
        {
          withCredentials:true
        }
      )
      setLoading(false)
      if(res.data.success){
        dispatch(setUserdata(res.data.user))
        navigate('/')
        toast.success(res.data.msg)
    
      }
      
      }
      catch(e){
        setLoading(false)
        toast.error(e.response.data.msg)
      }

  }


  return (
    <div className=' items-center justify-center h-screen w-screen md:flex bg-black'>
      
      <div className='bg-black w-1/2 flex items-center justify-center  text-white'>
        <div className='bg-white rounded-2xl text-black p-15 pr-10 pl-10  shadow-[0_0_50px_15px_#FF00FF80] relative'>
          {
            loading&& <ClipLoader className='absolute  top-35 left-40'></ClipLoader>
          }
           <h1 className='font-bold text-4xl  flex items-center justify-center tracking-tight   '>SIGN IN</h1>
           <form className='m-2' onSubmit={submitSignUp}>
            <div className='flex flex-col '>
             <input type="username" className='  p-1 m-3 border-2 border-black  rounded-xl' placeholder='username'name='username' onChange={handleFormChange} />
 <div className='relative  w-full  flex'>
              <input type={showPass? "text":"password"} className=' w-full p-1 m-3 border-2 border-black rounded-xl' placeholder='password ' name='password' onChange={handleFormChange}/>
            {
              showPass?(
                 (
                  <FaEye onClick={showPassword} className='absolute right-5 top-6' ></FaEye>
                )

              ):
              (
                  (
                    <IoIosEyeOff onClick={showPassword} className='absolute right-5 top-6'  />
                  )
              )
            }
            </div>            </div>
            <div className='flex gap-1'>
            <p>Dont have an account yet?</p>
            <Link to="/signup" className='font-myfont font-bold'>Signup</Link>
           </div>
           <Link to="/forgot-password">
             <div className='flex items-center justify-center font-bold'>forgot password?</div>
           </Link>
            <div className='flex items-center justify-center m-3'>
              <button className='hover:bg-green-500 font-bold bg-red-500 rounded-2xl border-2 border-black w-1/2 flex items-center justify-center'>Sign In</button>
            </div>
           </form>



        </div>

      </div>
      <div className=' hidden lg:block w-1/2'>
       <img className='w-full h-full' src="https://static.vecteezy.com/system/resources/previews/003/651/643/non_2x/v-letter-logo-icon-for-business-and-company-vector.jpg" alt="" />
      </div>

    </div>
  )
}

export default SignIn