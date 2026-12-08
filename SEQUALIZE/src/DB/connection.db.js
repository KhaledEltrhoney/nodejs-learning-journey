
import {Sequelize} from "sequelize";


export const sequelize = new Sequelize("blogappsequalize_test","root",'',{
    host:"127.0.0.1", // localhost
    port:3306,
    dialect:"mysql"
})

export async function checkDatabaseConnection(){
    try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
 }

export async function syncDBConnection(){
    try {
      const result =  await sequelize.sync({alter:false,force:false,match: /_test$/})
       console.log("Registered Models:",
            Object.keys(sequelize.models)
        );
    //   console.log({result})
      console.log("success sync")
    } catch (error) {
        console.log({error})
        console.log("error from sync")
    }
    
 }
