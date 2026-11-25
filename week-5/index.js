const express = require("express");
const path = require("node:path");
const app = express()
const port = 3000;
const isLoggedIn = true
let role = "admin"
let users = [{name:"khaled",email:"khaled@gmail.com",password:"123456",id:123}]

app.listen(port, "127.0.0.1", 511, () => {
    console.log(`server is running on port ${port}`)
})
// convert req buffer
// const convertJsonBufferData=(req,res,next)=>{
//     bodyData=''
//     req.on("data",(chunk)=>{
//         bodyData+=chunk
//     }).on("end",()=>{
//         req.body=JSON.parse(bodyData)
//         return next();
//     })

// }

// middle ware fun 
const auth = (req, res, next) => {
    if (isLoggedIn) {
        return next();
    } else {
        res.send({ message: "not Authourized" })
    }
}
const authourization = (req, res, next) => {
    if (role === "admin") {
        return next();
    } else {
        res.send({ message: "leek" })
    }
}
//app.post("/auth/signup",convertJsonBufferData,(req,res,next)
app.use(express.json())

app.post("/auth/signup", (req, res, next) => {
    const { name, email, password } = req.body;
    let userExist = users.find((user) => user.email === email)
    if (userExist) {
        return res.status(409).send({ message: "user Already Exist" })
    }
    users.push({ name, email, password, id: Date.now() })
    res.status(201).send("created successfully")
})

app.post("/auth/signin", (req, res, next) => {
    const { name, email, password } = req.body;
    let user = users.find((user) => user.email === email && user.password === password)
    if (!user) {
        return res.status(409).send({ message: "Invalid Name or Password" })
    }
    res.json({ message: "successfully login", user })
})
// params


// app.get("/user/:id{/:age}",(req,res,next)=>{
// console.log(req.params)
// const {id}=req.params
// console.log("idddd: " ,id)
// res.send({message:"donnnnne"})
// })

app.get("/user/profile/:id",(req,res,next)=>{
const {id}=req.params
let user=users.find((user)=>user.id === Number(id))
    if(!user){
        return res.status(404).send({message:"user not found"})
    }else{
        return res.send({message:"Found",user})
    }
})
// query param
app.get("/user/search",(req,res,next)=>{
    console.log(req.query)
    const {searchKey}=req.query
    let user=users.find((user)=>user.name === searchKey)
    if(!user){
        return res.status(404).send({message:"user not found"})
    }else{
        return res.send({message:"Found",user})
    }
})

app.use(auth, authourization)
app.get("/", (req, res, next) => {
    // res.json({name:"khaled"})
    // res.download(path.resolve("./test.txt"))
    res.send("helllllllllo")
})

app.get("/about", (req, res, next) => {
    res.send("<h1>hi from about endpoint</h1>")
})

app.all("{/*dummy}", (req, res, next) => {
    res.status(404).json({ message: "invalid end point" })
})