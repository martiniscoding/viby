import mongoose from "mongoose";

const loopSchema = new mongoose.Schema({
     author:{
            type: mongoose.Schema.Types.ObjectId,
            ref:'User',
            required: true
        },
        media:{
            type:String,
            required: true 
        },
        caption:{
            type: String
        },
        likes:[{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User"
        }],
        commments:[{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User"
        }]
    

},{timestamps: true})

const Loop= await mongoose.model('Loop', loopSchema)