const authController=require("./auth/auth.controller")
function bootstrap(){
    const express=require("express")
    const app = express()
    const port =3000

    app.get('/',(req,res,next)=>{
        res.send({message:"succcessss"})
    })
    app.use("/auth",authController)
    return  app.listen(port,()=>{
        console.log(`app listen on port ${port}`)
    })
}
module.exports=bootstrap