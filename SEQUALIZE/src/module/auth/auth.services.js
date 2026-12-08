import { UserModel } from "../../DB/model/User.model.js"
const errorHandling=async ({res,error}={})=>{
    if(error?.name==="SequelizeUniqueConstraintError"){
        return res.status(409).json({message:"DB Constraint Error",error})
    }
    if(error?.name==="SequelizeValidationError"){
        return res.status(400).json({message:"DB validation Error",error})
    }
    return res.status(500).json({message:"server error",error,info:error.message,stack:error.stack}
        
    )
}
export const signin=async (req,res,next)=>{
   try {
     await UserModel.create(req.body)
   return  res.send({message : "done signin"})
   } catch (error) {
    await errorHandling({res,error})
   }
}