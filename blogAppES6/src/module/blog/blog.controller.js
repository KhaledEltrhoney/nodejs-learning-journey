import { Router } from "express";
import { connection } from "../../DB/connection.db.js";
import { createBlog ,list} from "./blog.services.js";
const router = Router();



router.post("/",createBlog)

router.get("/",list)



export default router