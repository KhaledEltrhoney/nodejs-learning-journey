
import {Router} from "express"
import { signin } from "./auth.services.js"

const router =Router()

router.post("/signIn",signin)


export default router