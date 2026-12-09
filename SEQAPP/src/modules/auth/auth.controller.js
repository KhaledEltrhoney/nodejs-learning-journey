import *as authService from "./auth.service.js"
import {Router} from "express"
const router =Router()

router.post("/signIn",authService.signIn)
router.post("/signUp",authService.signUp)

export default router