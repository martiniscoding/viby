import http from 'http'
import express from "express"
import { Server } from 'socket.io'

export const app = express()
export const server = http.createServer(app)
export const io = new  Server(server , {
    cors:{
        origin:"http://localhost:5173",
        methods:["GET", "POST"]
    }
})

const userSocketMap={}   //userId:socketId

export const getsocketId = (recieverId)=>{
    if(recieverId){
        return userSocketMap[recieverId]
    }
}

io.on("connection" , (socket)=>{
    const userId= socket.handshake.query.userid
    console.log("userid",userId)
    if(userId!=undefined){
        userSocketMap[userId]=socket.id
    }
    
    io.emit("getonlineusers", Object.keys(userSocketMap))
    console.log(`here is the map `,userSocketMap)
socket.on("disconnect", ()=>{
    delete userSocketMap[userId]
    io.emit("getonlineusers", Object.keys(userSocketMap))
})
})

