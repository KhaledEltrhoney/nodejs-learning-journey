import {Router} from "express"
import { user } from "./user.services.js"

const router =Router()

router.get("/",user)


export default router