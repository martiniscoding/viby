import { success } from "zod"
import { Message } from "../models/message.model.js"
import { Conversation } from "../models/Conversation.js"
import { getsocketId, io } from "../socket.js"

export const sendMessage = async(req,res)=>{
    try{
        const senderId= req.id 
       const reciverId = req.params.id
       const message = req.body.message

       const createMessage= await Message.create({
        sender:senderId,
        reciever:reciverId,
        message: message
       })
       if(!createMessage){
        return res.status(400).json({
            success:false ,
            msg:"could not create message"
        })
       }
       const conversation = await Conversation.findOne({
        participants:{
            $all :[senderId,reciverId]
        }
       })
       if(!conversation){
        const conversation= await Conversation.create({
            participants:[senderId, reciverId],
            messages:[createMessage._id]
        })
       }
       else{
        conversation.messages.push(createMessage._id)
        await conversation.save()
        await conversation.populate("messages")
        
       }
       console.log(`reciver id is `, reciverId)
       const recieverSocketId= getsocketId(reciverId)
       console.log(`reciever id `,recieverSocketId)
       console.log("hehe")
       if(recieverSocketId){
             io.to(recieverSocketId).emit("newmessage",createMessage  )
       }
       
       return res.status(200).json({
       success:true,
       message: createMessage
       
       })
        
    }
    catch(error){
        console.log(`error is comming from sendMessage ${error.message}`)
    }

}

export const getAllMessage = async(req,res)=>{
    try{
        const senderId = req.id
        const recieverId= req.params.id
        const conversation= await Conversation.findOne({
            participants:{
                $all:[senderId,recieverId]
            }
        })
       if(!conversation){
        res.status(200).json({
            msg:"start"
        })
       }
        
        console.log(conversation)
        await conversation.populate("messages")
        return res.status(200).json({
            conversation :conversation.messages
        })
    }
    catch(error){
        console.log(`error is comming from get message ${error.message }`)
    }
}

export const getRecentUsersId = async(req,res)=>{
    try{
        const currentUserId= req.id
        const conversation = await Conversation.find({
            participants:currentUserId
        }).populate("participants").sort({updatedAt:-1})
        const userMap={}
        conversation.participants.forEach((user)=>{
            if(user!=currentUserId){
                userMap(user._id)=user
            }
        })
        const previousUsers = Object.values(userMap)
        res.status(200).json({
            previousUsers
        })
    }
    catch(error){
        console.log(`error is comming from ${error.message}`)
    }
}