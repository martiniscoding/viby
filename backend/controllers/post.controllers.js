
import { success } from "zod";
import { uploadToCloudinary } from "../middleware/uploadToCloud.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";

export const uploadPost = async (req, res) => {
  try {
    console.log(req.id)
     let media = req.files.media
     let mediaType= req.body.mediaType
     let caption = req.body.caption
     if(!media || !mediaType || !caption){
      return res.status(400).json({
        success:false , 
        msg:"enter all the fields "
      })
     }
    console.log(media)
     if(!caption=='image' && !caption=='video'){
      return res.status(400).json({
        success:false,
        msg:"you can only upload image or video"
      })

     }
    
    if(media){
      media = await uploadToCloudinary(media, "POST")
    }
    
    const createPost= await Post.create({
      media:media,
      mediaType:mediaType,
      caption: caption,
      author: req.id
    })
    if(!createPost){
      return res.status(400).json({
        success:false ,
        msg:"could not create post"
      })
    }
    const populatedPost= await Post.findById(createPost._id).populate(
      "author", "name userName photo"
    )
    const user = await User.findById(req.id)
    user.posts.push(createPost._id)
    await user.save()

    return res.status(200).json({
      success:true,
      msg:"post created successfully",
      post:populatedPost
    })
  } catch (error) {
    console.log(`error from upload post ${error.message}`);
  }
};

export const getAllPost= async (req,res)=>{
  try{
    const allPost = await Post.find().populate("author" , "name userName photo")
    return res.status(200).json({
      success:true ,
      allpost : allPost
    })
  }
  catch(error){
    console.log(`error is comming from getpost ${error.message}`)
  }

}

export const like = async (req,res)=>{
  try{
     const postId = req.params.postId
     const post = await Post.findById(postId)
     if(!post){
      return res.status(400).json({
        success:false ,
        msg:"post not found"
      })
     }
     const alreadyLiked= post.likes.some((id)=>{
       return id.toString()==req.id.toString()
     })
     if(alreadyLiked){
      post.likes = post.likes.filter((id)=>{
        return id.toString()!=req.id.toString()
      })
     }
     else{
      post.likes.push(req.id)
     }
     await post.save()
     await post.populate("author" , "name userName photo")
     return res.status(200).json({
      success: true ,
      post :post 
     })
  }
  catch(error){
    console.log(`error is comming from like ${error.message}`)
  }
}

export let comment = async(req,res)=>{
  const message = req.body.caption
  const postId = req.params.postId
  const post = await Post.findById(postId)
  if(!post){
    return res.status(400).json({
      success:false ,
      msg:"post not found"
    })
  }
  post.commments.push({
    author:req.id,
    messagge:message
  })
  await post.save()
  await post.populate("author" , "name userName photo")
  await post.populate("commments" , "author")
  
  
   return res.status(200).json({
      success: true ,
      post :post 
     })
}

export const saved = async (req,res)=>{
  try{
     const postId = req.params.postId
     const post = await Post.findById(postId)
     const user = await User.findById(req.id)
   
     const alreadysaved= user.saved.some((id)=>{
       return id.toString()==req.id.toString()
     })
     if(alreadySaved){
      user.saved = user.saved.filter((id)=>{
        return id.toString()!=postId.toString()
      })
     }
     else{
      user.saved.push(postId)
     }
     await User.save()
     user.populate("saved")
     return res.status(200).json({
      success: true ,
      user :user 
     })
  }
  catch(error){
    console.log(`error is comming from like ${error.message}`)
  }
}
