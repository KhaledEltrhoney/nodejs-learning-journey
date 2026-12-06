import { connection } from "../../DB/connection.db.js";

export const createBlog=(req,res,next)=>{
    const {title,content,autherId}=req.body;
    console.log({title,content,autherId})
    
    const findUserQuerey=`SELECT * FROM Users WHERE u_id=?`
    connection.execute(findUserQuerey,[autherId],(error,data)=>{
        if(error){
        return res.status(500).json({message:"error from runing Querey",error})
        }
        if(!data.length){
            return res.status(404).send({message:"Cannot Create Blog For Invalid id"})
        }
        const insertQuerey=`INSERT INTO blogs (b_title,b_content,b_auther_id) VALUES (?,?,?)`
        connection.execute(insertQuerey,[title,content,autherId],(error,data)=>{
        if(error){
        return res.status(500).json({message:"error from runing Querey",error})
        }
        return res.status(201).send({message : "blog created Successfully",data})
        })
        
    })
    
}


export const list=(req,res,next)=>{
    
    const getAllBlogs=`SELECT  U.u_id , U.u_firstName , blogs.* From blogs RIGHT JOIN Users AS U ON U.u_id=blogs.b_auther_id`
    connection.execute(getAllBlogs,(error,data)=>{
        if(error){
        return res.status(500).json({message:"error from runing Querey",error})
        }
        return res.send({message:"successfull retrieve" , blogs:data})
        
    })
    
}