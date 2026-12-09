import {UserModel} from "../../DB/models/User.model.js"
import { errorHandling, successResponse } from "../../utils/response.js";
// export const signin = async(req,res,next)=>{
//    try {
//     //  const {firstName,middleName,lastName,email,password} = req.body;
//         const {fullName,email,password} = req.body;

//     const user =await UserModel.create({fullName,email,password})
//     // build+save
//     // const user = await UserModel.build(req.body)
//     // console.log(user)
//     // await user.save()

//     /// insert one line
//     // const user = await UserModel.create(req.body)

//     // insert mini rows
//     // const user = await UserModel.bulkCreate(req.body.users)

//     // insert and update 
//     // const user = await UserModel.upsert(req.body)

//     return successResponse({res,status:201,data:user})
//    } catch (error) {
//    return errorHandling({error,res})
//    }
// }

export const signUp =async (req,res,next)=>{
    const {email} = req.body
try {
    const user = await UserModel.findOrCreate({
    where:{
        email
    },
    defaults:req.body
})
return user[1] ?  successResponse({res,status:201,data:user[0]}):successResponse({res,message:"email exist",status:409})
 
} catch (error) {
    errorHandling({error,res})
}



}
export const signIn =async (req,res,next)=>{
    const {email,password} = req.body
try {
    const user = await UserModel.findOne({
    where:{
        email,
        password
    }
})
return user ?  successResponse({res,data:{user}}):successResponse({res,message:"In-valid email or password",status:404})
 
} catch (error) {
    errorHandling({error,res})
}



}