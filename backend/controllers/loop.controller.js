import { success } from "zod"
import { uploadVideoToCloudinary } from "../config/video.cloudinary.js"
import { Loop } from "../models/loop.model.js"
import User from "../models/user.model.js"

export const upload= async(req,res)=>{
    try{
        const media = req.files.media
        const caption = req.body.caption

     const video = await uploadVideoToCloudinary(media,"loops")
     if(!video){
        return res.status(400).json({
            msg:"could not uplaod loop"
        })
     }
    const loop = await Loop.create({
        author:req.id,
        caption:caption,
        media:video,
    })
    const user = await User.findById(req.id)
    user.loops.push(loop._id)
    await user.save()
    const populatedLoop = await Loop.findById(loop._id).populate("author", "name userName photo") 
    return  res.status(200).json({
        success:true ,
        msg:"uploaded loop successfully",
        loop : populatedLoop
    })
    }
    catch(error){
        console.log(`error from upload loop ${error.message}`)
    }

}

export const like = async(req,res)=>{
    try{
        const loopId= req.params.loopid 
    const loop = await Loop.findById(loopId)
    if(!loop){
    return res.status(400).json({
        success:false,
        msg:"loop not found"
    })
    }
    const alreadyLiked = loop.likes.some((id)=>{
        return id.toString()==req.id.toString()
    })
    if(alreadyLiked){
        loop.likes= loop.likes.filter((id)=>{
            return id.toString()!= req.id.toString()
        })
    }
    else{
        loop.likes.push(req.id)
    }
    await loop.save()
    const populateLoop = await Loop.findById(loop._id).populate(
        "author" , "name userName photo"
    )
    return res.status(200).json({
        success: true , 
        msg :"liked post successfully",
        loop:populateLoop
    })
    }
    catch(error){
        console.log(`error is comming from like loop ${error.message}`)
    }

}

export const comment = async(req,res)=>{
    try{
        const loopid= req.params.loopid
    const message = req.body.message
    const loop = await Loop.findById(loopid)
    if(!loop){
        return res.status(400).json({
            success:false ,
            msg:"loop not found"
        })
    }
    loop.commments.push({
        author:req.id,
        messagge:message
    })
    loop.save()
    loop.populate("comments.author")
    return res.status(200).json({
        success:true ,
        loop:loop
    })
    }
    catch(error){
        console.log(`error comming from loop comment ${error.message}`)
    }


}

export const getAllLoop= async (req,res)=>{
  try{
    const allLoop = await Loop.find().populate("author" ,"name userName photo").populate("comments.author")
    return res.status(200).json({
      success:true ,
      allloop : allLoop
    })
  }
  catch(error){
    console.log(`error is comming from allLoop ${error.message}`)
  }

}
