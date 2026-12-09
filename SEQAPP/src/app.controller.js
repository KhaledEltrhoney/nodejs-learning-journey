import express from "express"
import authController from './modules/auth/auth.controller.js'
import blogController from './modules/blog/blog.controller.js'
import userController from './modules/user/user.controller.js'
import { checkDataBaseConnection, SyncDataBase } from "./DB/connection.db.js"
export const bootstrap=async ()=>{
const app =express()
const port =3000
// DB Connection 
await checkDataBaseConnection()
await SyncDataBase()
// Convert request buffer
app.use(express.json())

app.get("/",(req,res,next)=>{
    res.send({message:"Welcome to blog app"})
})

// app router
app.use('/auth',authController)
app.use('/user',userController)
app.use('/blog',blogController)
// handle Invalid endpoint 
app.all("{/*dummy}",(req,res,next)=>{
    res.status(404).json({message:"In-Valid End Point"})
})
return app.listen(port,()=>{
    console.log(`app running on port ${port}`)
})
}