
import {Router} from "express"
import { blog } from "./blog.services.js"

const router =Router()

router.get("/",blog)


export default router