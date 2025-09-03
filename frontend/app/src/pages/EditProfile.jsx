import axios from 'axios'
import React, { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setProfile, setUserdata } from '../redux/userSlice'
import { ClipLoader } from 'react-spinners'

function EditProfile() {
    const [loading, setLoading]= useState(false)
    const imgInput = useRef()
    const navigate= useNavigate()
    const {userData}= useSelector((state)=>{
        return state.user 
    })
     const [frontendImage , setfrontendimgage]= useState(userData.photo.url ||  dp)
     const [backendImage, setbackendImage]= useState()
    const [form, setform]= useState({
        name:"",
        userName:"",

    })
    const {profile} = useSelector((state)=>{
        return state.user
    })
    const dispatch= useDispatch()
    const handleForm= (e)=>{
        setform((prev)=>{
            return {
                ...prev,
                [e.target.name]:e.target.value
            }
        })

    }

    const handleSubmit= async(e)=>{
        e.preventDefault()
        setLoading(true)
        const formData= new FormData()
         formData.append("name", form.name)
        formData.append("userName" ,form.userName)
         formData.append("photo", backendImage)
         
       try{
         const res = await axios.put("http://localhost:8000/api/user/update",formData, {
            withCredentials:true,
            headers: { "Content-Type": "multipart/form-data" },
         })
         
        if(res.data.success){
            setLoading(false)
            dispatch(setProfile(res.data.profile))
            dispatch(setUserdata(res.data.profile))
            navigate("/")
            toast(res.data.msg)
            
        }
       }
       catch(error){
        toast(error.response.data.msg)
        navigate("/")
       }
    }
    const handleImage= (e)=>{
       const file= e.target.files[0]
       setbackendImage(file)

       setfrontendimgage(URL.createObjectURL(file))
       console.log(URL.createObjectURL(file))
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
            <img src={frontendImage} className='size-50 rounded-full' alt=""  ref={imgInput}/>
            {
                loading?(
                        <ClipLoader className='text-yellow-400'></ClipLoader>
                ):(
                    <div  onClick={()=>{
                imgInput.current.click()
            }} className='text-white font-bold hover:cursor-pointer  '>
                Clik here to change image 
            </div >
                )
            }
            <input type="file"  className=' hidden bg-white relative right-2 ' ref={imgInput} onChange={handleImage}/>
            <input type="text" className='bg-white rounded' placeholder='name' name='name' onChange={handleForm}/>
            <input type="text" className='bg-white rounded' placeholder='userName' name='userName' onChange={handleForm}/>
            <button className='bg-white w-[100px] rounded '>Edit Profile</button>
        </form>

        
    </div>
  )
}

export default EditProfile