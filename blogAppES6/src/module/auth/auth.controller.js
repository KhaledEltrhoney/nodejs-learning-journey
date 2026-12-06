import { Router } from "express";
import { signin, signup } from "./auth.services.js";
const router = Router();


router.post("/signUp",signup)

// app.post("/auth/signIn",(req,res,next)=>{
//     const {email,password} = req.body;
//     console.log({email,password,})
//     const userExistQuery=`SELECT * FROM Users WHERE u_email=?`
//     connection.execute(userExistQuery,[email],(error,data)=>{
//         if(error){
//             return res.status(500).json({message:"error from running this querey",error})
//         }
//         if(data.length){
//             const{u_password}=data[0];
//             console.log(data)
//             if(password ===u_password ){
//             return res.send({message : "signIn Successfully"})
//             }else{
//                 return res.send({message:"Invalid Email OR PAssword"})
//             }
            
//         }
//         return res.send({message:"Invalid Email OR PAssword"})
//     })
    
// })

router.post("/signIn",signin)





export default router