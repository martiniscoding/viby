import mongoose  from "mongoose";


const messageScehma = new mongoose.Schema({
    sender:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    reciever:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    message :{
        type: String 
    },
    image :{
        type: String
    }
}, {timestamps: true})

export const Message = mongoose.model("message", messageScehma)