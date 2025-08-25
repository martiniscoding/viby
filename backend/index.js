import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import cors from "cors"
import { ConnectToDatabase } from './database/db.js'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.routes.js'
import { userRouter } from './routes/user.router.js'
import fileUpload from 'express-fileupload'
const app = express()
app.use(express.json())


app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
    
}))

app.use(fileUpload({

 useTempFiles: true,

 tempFileDir:"./temp/"

}))
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use('/api/user', userRouter)





const PORT= process.env.PORT
app.listen(PORT, ()=>{
    ConnectToDatabase()
    console.log(`server started at ${PORT}`)
})




