import mongoose from "mongoose";

export async function ConnectToDatabase(){
    try{
        const connectionEstablished= await mongoose.connect(process.env.MONGO_URL)
        if(connectionEstablished){
            console.log("connected to databse")
        }   
    }
    catch(error){
        console.log(error.message)
    }

}