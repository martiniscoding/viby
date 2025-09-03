import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import cors from "cors"
import { ConnectToDatabase } from './database/db.js'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.routes.js'
import { userRouter } from './routes/user.router.js'
import fileUpload from 'express-fileupload'
import postRouter from './routes/post.routes.js'
import loopRouter from './routes/loop.routes.js'
import storyRouter from './routes/story.routes.js'
import { messageRouter } from './routes/message,route.js'
import { app, server } from './socket.js'

app.use(express.json())


app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
    
}))
app.use(express.urlencoded({ extended: true }));

app.use(fileUpload({

 useTempFiles: true,

 tempFileDir:"./temp/"

}))
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use('/api/user', userRouter)
app.use("/api/post" ,postRouter )
app.use("/api/loop" ,loopRouter )
app.use("/api/story", storyRouter)
app.use("/api/message", messageRouter)




const PORT= process.env.PORT
server.listen(PORT, ()=>{
    ConnectToDatabase()
    console.log(`server started at ${PORT}`)
})




