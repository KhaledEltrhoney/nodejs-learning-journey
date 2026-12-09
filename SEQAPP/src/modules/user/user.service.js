import { Op } from "sequelize"
import { UserModel } from "../../DB/models/User.model.js"
import { errorHandling, successResponse } from "../../utils/response.js"
import { Blog } from "../../DB/models/Blog.model.js"


// export const user = async (req,res,next)=>{
// try {
//     // const users=await UserModel.findAll({
//     //     // attributes:["firstName","lastName",["U_email","userEmail"]]
//     //     // attributes:{
//     //     //     exclude:["password"]
//     //     // },
//     //     where:{
//     //         // firstName:"khaled"
//     //         [Op.or]:[
//     //             {firstName:"khaled"},
//     //             {middleName:"mohamed"},
//     //             {lastName:"rabea"}
//     //         ]
//     //     }
//     // })

//     const page= parseInt(req?.query.page<1 ? 1:req.query.page)
//     const limit = parseInt(req?.query.limit<1 ? 1:req.query.limit)
//     const users = await UserModel.findAndCountAll({
//         limit:limit,
//         offset:(page-1)*limit

//     })
//     successResponse({res,data:users})
// } catch (error) {
//     errorHandling({error,res})
// }
// }

export const getUserById=async (req,res,next)=>{
    try {
        const user = await UserModel.findByPk(req.params.userId,{
            include:[
                {
                    model:Blog
                }
            ]
        })   
        return user ? successResponse({res,data:user}):successResponse({res,status:404,message:"In-valid Id"})
        
    } catch (error) {
        return errorHandling({error,res})
    }
}

export const updateUser= async (req,res,next)=>{
    try {
        const user = await  UserModel.update(req.body,{
        where:{
            id:req.params.userId
        }
        })
        return user[0] ?  successResponse({res,data:user,message:"user updated Successfully"}) : successResponse({res,status:404,data:user,message:"cannot update this user"})

    } catch (error) {
        return errorHandling({error,res})
    }
}

export const deleteUser= async (req,res,next)=>{
    try {
        const user = await  UserModel.destroy({
        where:{
            id:req.params.userId
        },
        force:true
        })
            return user ?  successResponse({res,data:user,message:"user deleted Successfully"}) : successResponse({res,status:404,data:user,message:"cannot delete this user"})
        // return successResponse({res , data:user})
    } catch (error) {
        return errorHandling({error,res})
    }
}
export const freezeUser= async (req,res,next)=>{
    try {
        const user = await  UserModel.destroy({
        where:{
            id:req.params.userId
        }
        })
            return user ?  successResponse({res,data:user,message:"user deleted Successfully"}) : successResponse({res,status:404,data:user,message:"cannot delete this user"})
        // return successResponse({res , data:user})
    } catch (error) {
        return errorHandling({error,res})
    }
}
export const restoreUser= async (req,res,next)=>{
    try {
        const user = await  UserModel.restore({
        where:{
            id:req.params.userId
        }
        })
            return user ?  successResponse({res,data:user}) : successResponse({res,status:404,data:user,message:"In-valid user"})
        // return successResponse({res , data:user})
    } catch (error) {
        return errorHandling({error,res})
    }
}

