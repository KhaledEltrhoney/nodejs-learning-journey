import { Router } from "express";
import { deleteUser, getUserById, searchUser, updateUser } from "./user.services.js";
const router = Router();


router.get("/user/:id/profile",getUserById)

router.get("/user/search",searchUser)

router.patch("/user/:id",updateUser)

router.delete("/user/:id",deleteUser)




export default router