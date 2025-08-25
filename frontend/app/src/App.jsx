import React from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import { Toaster } from 'react-hot-toast'
import ForgotPassword from './pages/Forgotpassword'
import VerifyOtp from './pages/VerifyOtp'
import NewPassword from './pages/NewPassword'
import Home from './pages/Home'
import { useSelector } from 'react-redux'
import GetCurrentUser from './hooks/GetCurrentUser'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'

function App() {
  const navigate = useNavigate()
  
  const user= useSelector((state)=>{
    return state.user
  })
  return (
   <div>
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
    
   </Routes>
   </div>
  )
}

export default App