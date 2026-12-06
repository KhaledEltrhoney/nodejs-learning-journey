const router=require("express").Router();
const {login,signup}=require("./auth.services")

router.get("/login",login)

router.get('/signup',signup)


module.exports=router