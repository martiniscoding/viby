import mongoose from "mongoose";

const postSchema= new mongoose.Schema({
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true
    },
    mediaType:{
        type: String,
        enum:["image", "video"],
        required: true
    },
    media:{
        url:{
            type:String,
            required: true 
        },
        public_id:{
        type:String
       }
    },
    caption:{
        type: String
    },
    likes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }],
    commments:[
    {
         author:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    messagge:{
        type: String
    } 
    }
    ]


},{timestamps:true})

const Post =  mongoose.model("Post", postSchema)

export default Post