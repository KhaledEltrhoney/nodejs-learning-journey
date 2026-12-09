import *as userService from "./user.service.js"
import {Router} from "express"
const router =Router()

router.get("/:userId",userService.getUserById)
router.patch("/:userId",userService.updateUser)
router.delete("/:userId/freeze",userService.freezeUser)
router.delete("/:userId",userService.deleteUser)
router.patch("/:userId/restore",userService.restoreUser)



export default router