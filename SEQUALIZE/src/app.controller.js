import express from "express"
import authController from "./module/auth/auth.controller.js"
import userController from "./module/user/user.controller.js"
import blogController from "./module/blog/blog.controller.js"
import { checkDatabaseConnection, syncDBConnection } from "./DB/connection.db.js"
import { UserModel } from "./DB/model/User.model.js"
const bootstrap=async ()=>{
    const app=express()
    let port=3000;
    // DB
    await checkDatabaseConnection()
    await syncDBConnection()
     // convert request buffer
    app.use(express.json())


    app.get("/",(req,res,next)=>{
        res.send({message:"donnne"})
    })
   
    // app router
    app.use("/auth",authController)
    app.use("/user",userController)
    app.use("/blog",blogController)

    app.all("{/*dummy}",(req,res)=>{
        res.status(404).json({message:"In-valid Endpoint"})
    })
    app.listen(port,()=>{
        console.log(`server is running on port ${port}`)
    })

}

export default bootstrap