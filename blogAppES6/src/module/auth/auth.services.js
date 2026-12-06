
import { connection } from "../../DB/connection.db.js";
export const signup=(req,res,next)=>{
    const {firstName,middleName,lastName,email,password,confirmPassword}=req.body;
    console.log({firstName,middleName,lastName,email,password,confirmPassword});
    if(password !== confirmPassword){
        return res.status(400).send({message:"password miss match with confirm password"})
    }
    const emailExistquery=`SELECT * FROM Users WHERE u_email=?`;
    connection.execute(emailExistquery,[email],(error,data)=>{
        if(error){
            return res.status(500).json({message:"error for running find querey" , error})
        }
        if(data.length){
            return res.status(409).json({message:"user already exist"})
        }
        const addUser = `INSERT INTO Users (u_firstName,u_middleName,u_lastName,u_email,u_confirmEmail,u_password) VALUES (?,?,?,?,?,?)`
        connection.execute(addUser,[firstName,middleName,lastName,email,email,password],(error,data)=>{
            if(error){
            return res.status(500).json({message:"error for running find querey" , error})
            }
            res.status(201).json({message:"user Created Successfully",data})
        })
    })

    
}


export const signin=(req,res,next)=>{
    const {email,password} = req.body;
    console.log({email,password,})
    const signInQuerey=`SELECT * FROM Users WHERE u_email=? AND u_password=?`
    connection.execute(signInQuerey,[email,password],(error,data)=>{
        if(error){
            return res.status(500).json({message:"error from running this querey",error})
        }
        if(!data.length){
            return res.status(404).send({message:"In-valid Email Or Password"})
        }
        res.send({message:"sign In Successfully",user: data[0]})
    })
    
}