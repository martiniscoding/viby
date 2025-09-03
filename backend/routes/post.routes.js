import express from "express"
import { comment, getAllPost, like, saved, uploadPost } from "../controllers/post.controllers.js"
import { isAuth } from "../middleware/isAuth.js"


const postRouter = express.Router()


postRouter.post("/upload" , isAuth, uploadPost)
postRouter.get("/getall" , isAuth, getAllPost)
postRouter.post("/like/:postId" , isAuth, like)
postRouter.post("/comment/:postId" , isAuth, comment)
postRouter.post("/saved/:postId" , isAuth, saved )




export default postRouter