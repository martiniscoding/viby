import axios from 'axios'
import React, { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function EditProfile() {
    const imgInput = useRef()
    const navigate= useNavigate()
    const {userData}= useSelector((state)=>{
        return state.user 
    })
    const [form, setform]= useState({
        name:"",
        email:"",

    })
    const handleForm= (e)=>{
        setform((prev)=>{
            return {
                ...prev,
                [e.target.name]:e.target.value
            }
        })

    }
    const handleSubmit= async()=>{
       try{
         const res = await axios.put("http://localhost:8000/api/user/update",{
            name:form.name,
            email:form.email
        })
        if(res.data.success){
            navigate("/")
            toast(res.data.msg)
            
        }
       }
       catch(error){
        toast(error.response.data.msg)
        navigate("/")
       }
    }
  return (
    <div className='bg-black text-white h-screen w-screen p-5'>
        <h1 className='flex items-center justify-center text-4xl font-bold my-4'> EDIT PROFILE </h1>
        <div className='text-xl ml-5 fixed top-6 font-bold '>
            <button onClick={
                ()=>{
                    navigate(-1)
                }
            }>Back</button>
        </div>
        <form onSubmit={handleSubmit} className='flex flex-col items-center justify-center text-black gap-3  relative'>
            <img src={userData.photo.url} className='size-50 rounded-full' alt="" onClick={()=>{
                imgInput.current.click()

            }} />
            <input type="file"  className=' hidden bg-white relative right-2 ' ref={imgInput}/>
            <input type="text" className='bg-white rounded' placeholder='name' name='name' onChange={handleForm}/>
            <input type="text" className='bg-white rounded' placeholder='email' name='email' onChange={handleForm}/>
            <button className='bg-white w-[100px] rounded '>Edit Profile</button>
        </form>

        
    </div>
  )
}

export default EditProfile