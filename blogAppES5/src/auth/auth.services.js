const login=(req,res,next)=>{
return res.send({message:"logiiin"})
}

const signup=(req,res,next)=>{
return res.send({message:"signup"})
}

module.exports={login,signup}