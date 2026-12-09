export const errorHandling = ({error,res}={})=>{
if(error?.name === "SequelizeUniqueConstraintError"){
    return res.status(409).json({message:"SequelizeUniqueConstraintError",error})
}
if(error?.name === "SequelizeValidationError"){
    return res.status(400).json({message:"SequelizeValidationError",error})
}
return res.status(500).json({message:"server Error",error,info:error.message,stack:error.stack})
}

export const successResponse= ({res,status=200,data={},message="done"}={})=>{
    return res.status(status).json({message,data})
}