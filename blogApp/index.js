const mysql2 = require("mysql2")
const express=require("express")
const app = express();
const port = 3000;


const connection = mysql2.createConnection({
    database:"blogapp",
    port:3306,
    user:"root",
    password:""
})

connection.connect((error)=>{
if(error){
    console.log("failed to connect to data base : ",error)
}else{
    console.log("successful connection")
}
})




app.use(express.json())

app.post("/auth/signUp",(req,res,next)=>{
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

    
})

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

app.post("/auth/signIn",(req,res,next)=>{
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
    
})

app.get("/user/:id/profile",(req,res,next)=>{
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
    
})

app.get("/user/search",(req,res,next)=>{
    const {searchKey} = req.query;
    // console.log({searchKey})
    const searchUser=`SELECT * FROM Users WHERE u_firstName like ?`
    connection.execute(searchUser,[searchKey + "%"],(error,data)=>{
        if(error){
            return res.status(500).json({message:"faild to get this Querey"})
        }
        return data.length ? res.send({message:"successfull",data})
        :res.status(404).json({message:"No User Found"})
    })
    
})

app.patch("/user/:id",(req,res,next)=>{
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
})
app.delete("/user/:id",(req,res,next)=>{
    const {id}= req.params;
    const deleteQuerey=`DELETE FROM Users WHERE u_id=?`
    connection.execute(deleteQuerey,[id],(error,data)=>{
        if(error){
            return res.status(500).json({message:"faild to get this Querey"})
        }
        
        return data.affectedRows ? res.send({message:"user Deleted Successfully",data})
        :res.status(404).json({message:"user Not Found"})
    })
})

app.get("/",(req,res,next)=>{
    const sql = 'SELECT * FROM users';
    // connection.query(sql,(error,data)=>{
    // if(error){
    //     res.status(500).json({message:"error from server",error})
    // }else{
    //     res.send({message:"success",data})
    // }
   connection.execute(sql,(error,data)=>{
    if(error){
        res.status(500).json({message:"error from server",error})
    }else{
        res.send({message:"success",data})
    }
   })
})

app.post("/blog",(req,res,next)=>{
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
    
})

app.get("/blog",(req,res,next)=>{
    
    const getAllBlogs=`SELECT  U.u_id , U.u_firstName , blogs.* From blogs RIGHT JOIN Users AS U ON U.u_id=blogs.b_auther_id`
    connection.execute(getAllBlogs,(error,data)=>{
        if(error){
        return res.status(500).json({message:"error from runing Querey",error})
        }
        return res.send({message:"successfull retrieve" , blogs:data})
        
    })
    
})

app.all("{/*dummy}",(req,res,next)=>{
res.status(404).send({message:"in-valid end point"})
})

app.listen(port,'127.0.0.1',()=>{
    console.log(`server is running on port ::: ${port}`)
})