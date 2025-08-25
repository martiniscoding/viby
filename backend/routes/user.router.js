import express from "express"
import { isAuth } from "../middleware/isAuth.js"
import { getAllusers, getCurrentUser, getProfile, updateProfile } from "../controllers/user.controller.js"

export const userRouter= express.Router()

userRouter.get("/current" , isAuth, getCurrentUser)
userRouter.get("/allusers", isAuth , getAllusers)
userRouter.put("/update" , isAuth, updateProfile)
userRouter.get("/profile/:username" , isAuth, getProfile)