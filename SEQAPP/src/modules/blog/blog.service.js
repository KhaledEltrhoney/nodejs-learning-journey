
import { Blog } from "../../DB/models/Blog.model.js"
import { errorHandling, successResponse } from "../../utils/response.js"
import { UserModel } from './../../DB/models/User.model.js';
export const creteBlog =async(req,res,next)=>{
    try {
        const {content ,title,autherId} = req.body
        // await blog.checkUserExist(autherId)
        const user = await UserModel.findByPk(autherId)
        if(!user){
            return successResponse({res,status:404,message:"cannot create blog for in-valid id user"})
        }
        const blog = new Blog({title,content,B_auther_id:autherId})
        await blog.save()
        return successResponse({res,data:blog})
    } catch (error) {
      return   errorHandling({error,res})
    }

}
export const listBlog =async(req,res,next)=>{
    try {
        const blog= await Blog.findAll({
            include:[
                {
                    model:UserModel
                }
            ]
        })
        return successResponse({res,data:blog})
    } catch (error) {
      return   errorHandling({error,res})
    }

}