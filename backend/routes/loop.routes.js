import express from "express"
import { comment, getAllLoop, like, upload } from "../controllers/loop.controller.js"
import { isAuth } from "../middleware/isAuth.js"


const loopRouter = express.Router()


loopRouter.post("/upload" , isAuth, upload)
loopRouter.get("/getall" , isAuth, getAllLoop)
loopRouter.post("/like/:loopId" , isAuth, like)
loopRouter.post("/comment/:loopid" , isAuth, comment)





export default loopRouter