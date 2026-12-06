import { connection } from "../../DB/connection.db.js";

export const getUserById=(req,res,next)=>{
    const {id} = req.params;
    console.log({id})
    const findUser=`SELECT concat(u_firstName," ",u_middleName," ",u_lastName) as fullName, 
                    u_email as Email,
                    u_id as Id,
                    CONVERT(DATEDIFF(Now(),u_DOB)/365.25,int) as Age  FROM Users WHERE u_id=?`
    connection.execute(findUser,[id],(error,data)=>{
        if(error){
            return res.status(500).json({message:"faild to get this Querey"})
        }
        return data.length ? res.send({message:"successfull",data})
        :res.status(404).json({message:"In-Valid User Information"})
    })
    
}

export const searchUser=(req,res,next)=>{
    const {id}= req.params;
    const {DOB,firstName}=req.body;
    const updateQuerey=`UPDATE Users SET u_DOB = ? , u_firstName=? WHERE u_id=?`
    connection.execute(updateQuerey,[DOB,firstName,id],(error,data)=>{
        if(error){
            return res.status(500).json({message:"faild to get this Querey"})
        }
        return data.affectedRows ? res.send({message:"user Updated Successfully",data})
        :res.status(404).json({message:"user Not Found"})
    })
} 


export const updateUser=(req,res,next)=>{
    const {id}= req.params;
    const {DOB,firstName}=req.body;
    const updateQuerey=`UPDATE Users SET u_DOB = ? , u_firstName=? WHERE u_id=?`
    connection.execute(updateQuerey,[DOB,firstName,id],(error,data)=>{
        if(error){
            return res.status(500).json({message:"faild to get this Querey"})
        }
        return data.affectedRows ? res.send({message:"user Updated Successfully",data})
        :res.status(404).json({message:"user Not Found"})
    })
}

export const deleteUser=(req,res,next)=>{
    const {id}= req.params;
    const deleteQuerey=`DELETE FROM Users WHERE u_id=?`
    connection.execute(deleteQuerey,[id],(error,data)=>{
        if(error){
            return res.status(500).json({message:"faild to get this Querey"})
        }
        
        return data.affectedRows ? res.send({message:"user Deleted Successfully",data})
        :res.status(404).json({message:"user Not Found"})
    })
}