import { safeParse, success } from "zod"
import { authCheck } from "../zod/auth.zod.js"
import bcrypt from "bcryptjs";
import User from "../models/user.model.js"
import jwt from 'jsonwebtoken'
import { sendMail } from "../config/Mail.js";

export const signUp = async(req,res)=>{
    try{
        const {name, email, password, userName}= req.body
        if(!name || !email || !password || !userName){
            return res.status(400).json({
                success:false,
                msg:"enter all the fields"
            })
        }
        const checkInputValidat = authCheck.safeParse(req.body)
        
        if(!checkInputValidat.success){
            return res.status(400).json({
                success:false,
                msg:checkInputValidat.error.issues.map((e)=>{
                   return e.message
                })
            })
        }
        
        const findEmail= await User.findOne({
            $or:[{
                email:email
            },
            {
                userName:userName
            }]
        })
        
        if(findEmail){  // ✅ Fixed this line
            return res.status(400).json({
                success:false,
                msg:"Username or Email already exists"
            })
        }
        
        const hashedPass = await bcrypt.hash(password,10)
        const user = await User.create({
            name:name,
            email:email,
            userName:userName,
            password:hashedPass
        })
        res.status(200).json({
            success: true,
            user:user,
            msg:`Account created welcome ${user.name}`
        })
        
    }
    catch(error){
        console.log(`error at signup ${error.message}`)
        res.status(500).json({
            success: false,
            msg: "Internal server error"
        })
    }
}
export const signIn = async(req,res)=>{
    try{
        const { password, userName}= req.body
       
        const findEmail= await User.findOne({
                userName:userName
        })
     if(!findEmail){
        return res.status(400).json({
            success:false,
            msg:"Username do not exists"
        })
     }
     const checkPass = await bcrypt.compare(password, findEmail.password)
     if(!checkPass){
        return res.status(400).json({
            success:false,
            msg:"incorrect password"
        })
     }
     var token = jwt.sign(
            { 
              userId: findEmail._id
            }, process.env.JWT_KEY,
            {
                expiresIn:"10y"
            }
        )
        
        res.cookie("token", token,  {
          httpOnly: true,
          sameSite: "Strict",
          secure:false,
          maxAge:315360000000
        }).status(200).json({
            success: true,
            msg:"login success",
            user:findEmail
        })

    }
    catch(error){
        console.log(error.message)
    }


}

export const signOut = async(req,res)=>{
    res.cookie("token", "", { maxAge:0}).status(200).json({
        success:true,
        msg:"logged out sucessfully"
    })
}

export const sendOtp = async (req,res)=>{
    console.log(req.id)
    const userId= req.id
    const email=req.body.email
    const findEmail= await User.findOne({
        email:email
    })
    if(!findEmail){
        return res.status(401).json({
            success:false,
            msg:"email do not exist"
        })
    }
    const otp= Math.floor((Math.random()*10000)).toString()
    const updateOtp= await User.findOneAndUpdate(
          {email:email},
        {
           resetOtp:otp 
        },
        {
            new: true,
            runValidators: true
        }
    ) 
    if(updateOtp){
        console.log("hit this")
    }
    await sendMail(email,otp)
    res.status(200).json({
        success:true,
        msg:"reset otp sent on mail"
    })
}

export const verifyOtp= async(req,res)=>{
    try{
        console.log(req.id)
        const otp= req.body.otp
    const otpSent= await User.findById(req.id).select("resetOtp -_id")
    if(otp==otpSent.resetOtp){
        res.status(200).json({
            success:true,
            msg:"Otp verified successs"
        })
    }
    else{
         return res.status(400).json({
            success:false,
            msg:"wrong otp"
        })
    }
    }
    catch(e){
        console.log(e.message)
    }
    
}

export const changePass= async(req,res)=>{
  
    const newPass= req.body.newpassword
    const confirmPass = req.body.confirmpass
    if(newPass!=confirmPass){
        return res.status(400).json({
            success:false,
            msg:"both fields do not match"
        })
    }
    const changePass= await User.findByIdAndUpdate(
        req.id,
        {
            password:newPass
        }
    )
    if(changePass){
        const deleteOtp= await User.findByIdAndUpdate(
            req.id,
            {
                resetOtp:""
            }
        )
       
        res.status(200).json({
            success:true,
            msg:"password changed successfull"
        })
    }
}
