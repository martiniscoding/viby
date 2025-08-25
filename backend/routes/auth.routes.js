import express from "express"
import { changePass, sendOtp, signIn, signOut, signUp, verifyOtp } from "../controllers/auth.controller.js"
import { isAuth } from "../middleware/isAuth.js";

const authRouter= express.Router()

console.log('🚀 Auth router loading...');

authRouter.post("/signup", signUp)
authRouter.post("/test", (req,res)=>{
    res.send("test")
})
authRouter.post("/signin" , signIn)
authRouter.post("/signout", signOut)
authRouter.post("/reset", isAuth, sendOtp)
authRouter.post("/verify" , isAuth, verifyOtp)
authRouter.post("/change", isAuth, changePass)


export default authRouter