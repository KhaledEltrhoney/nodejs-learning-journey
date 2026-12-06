import { stablishDbConnection } from "./DB/connection.db.js";
import express from "express"
import authController from "./module/auth/auth.controller.js"
import userController from "./module/user/user.controller.js"
import blogController from "./module/blog/blog.controller.js"


const bootstrap= ()=>{
const app = express();
const port = 3000;

//DB Connection
stablishDbConnection()
// handle request buffer
app.use(express.json())
// app routing
app.use("/auth",authController)
app.use("/blog",blogController)
app.use("/user",userController)

app.all("{/*dummy}",(req,res,next)=>{
res.status(404).send({message:"in-valid end point"})
})


return app.listen(port,'127.0.0.1',()=>{
    console.log(`server is running on port ::: ${port}`)
})
}
export default bootstrap
