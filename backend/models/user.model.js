import mongoose from "mongoose";

const userScehma = new mongoose.Schema({
    name:{
        type: String,
        required: true 
    },
    email:{
        type:String, 
        required: true,
        unique:true
    },
    userName:{
        type: String,
        required: true,
        unique: true 
    },
    password:{
        type:String,
        required: true
    },
    photo:{
       url:{
         type: String,
        default:"https://w7.pngwing.com/pngs/178/595/png-transparent-user-profile-computer-icons-login-user-avatars-thumbnail.png"
       },
       public_id:{
        type:String
       }
    },
    followers :[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }],
    following :[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }],
    posts:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Post"
    }],
    saved:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Post"
    }],
    loops:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Loop"
    }],
    story:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Story"
    },
    resetOtp:{
        type: String || Number
    },
    otpExpires:{
        type: Date
    },
    otpVerified:{
        type:Boolean,
        default:false
    }
    

}, {timestamps:true})

const User =  mongoose.model("User", userScehma)

export default User