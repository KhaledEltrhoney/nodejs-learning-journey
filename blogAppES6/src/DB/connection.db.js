import mysql2 from "mysql2"
export const connection = mysql2.createConnection({
    database:"blogapp",
    port:3306,
    user:"root",
    password:""
})

export function stablishDbConnection (){
return connection.connect((error)=>{
if(error){
    console.log("failed to connect to data base : ",error)
}else{
    console.log("successful connection")
}
})
}