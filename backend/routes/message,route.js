import express from 'express'
import { isAuth } from '../middleware/isAuth.js'
import { getAllMessage, getRecentUsersId, sendMessage } from '../controllers/message.controller.js'
export const messageRouter = express.Router()

messageRouter.post("/send/:id", isAuth, sendMessage)
messageRouter.get("/getall/:id",  isAuth,getAllMessage)
messageRouter.get("/prevchat", isAuth, getRecentUsersId )
