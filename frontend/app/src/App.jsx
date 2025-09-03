import React, { useEffect } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import { Toaster } from 'react-hot-toast'
import ForgotPassword from './pages/Forgotpassword'
import VerifyOtp from './pages/VerifyOtp'
import NewPassword from './pages/NewPassword'
import Home from './pages/Home'
import { useDispatch, useSelector } from 'react-redux'
import GetCurrentUser from './hooks/GetCurrentUser'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Notfound from './pages/Notfound'
import Upload from './pages/Upload'
import getAllPost from './hooks/getAllPost'
import Inbox from './pages/chat/inbox'
import { io } from 'socket.io-client'
import { setonlineusers, setSocket } from './redux/socketslice'


function App() {
  const {socket}= useSelector((state)=>{
    return state.socket
  })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const user= useSelector((state)=>{
    return state.user
  })
  useEffect(()=>{
    if(user.userData){
      const socketio = io("http://localhost:8000", {
        query:{
          userid:user.userData._id
        }
      })
       console.log("created socket in backend")
      dispatch(setSocket(socketio))
      console.log(`socketio from fronen ${socketio}`)
      socketio.on("getonlineusers", (users)=>{
        dispatch(setonlineusers(users))
        
      })
    return ()=>{
      return socketio.close()
    }
    }
    else{
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }
    
    
  }, [])


  return (
   <div className='min-h-screen bg-black '>
     <Toaster></Toaster>
   <Routes>
    <Route path='/' element={user.userData?<Home/>:<Navigate to="/signin"></Navigate>}></Route>
    <Route path='/signin' element={<SignIn></SignIn>}></Route>
    <Route path='/signup' element={<SignUp></SignUp>}></Route>
    <Route path='/verify-otp' element={<VerifyOtp></VerifyOtp>}></Route>
    <Route path='/forgot-password' element={<ForgotPassword></ForgotPassword>}></Route>
    <Route path='/new-password' element={<NewPassword></NewPassword>}></Route>
    <Route path='/profile' element={<Profile></Profile>}></Route>
    <Route path='/editprofile' element={<EditProfile></EditProfile>}></Route>
    <Route path='/upload' element={<Upload></Upload>}></Route>
    <Route path='*' element={<Notfound></Notfound>}></Route>
    <Route path='/inbox' element={<Inbox></Inbox>}></Route>
    
   </Routes>
   </div>
  )
}

export default App