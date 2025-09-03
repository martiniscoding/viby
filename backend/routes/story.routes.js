import express from "express"
import { upload } from "../controllers/story.controller.js"
const storyRouter= express.Router()

storyRouter.post("/upload", upload)


export default storyRouter