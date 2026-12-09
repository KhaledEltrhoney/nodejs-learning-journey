import *as blogService from "./blog.service.js"
import {Router} from "express"
const router =Router()

router.post("/",blogService.creteBlog)
router.get("/",blogService.listBlog)

export default router