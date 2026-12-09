import {Sequelize} from "sequelize"
export const sequelize = new Sequelize('bfa7n1p8xkcwil393813', 'uy4wsep2buwhcgdm', 'kIYLakQ3VmxaFSnAycnB', {
  host: 'bfa7n1p8xkcwil393813-mysql.services.clever-cloud.com',
  port:"3306",
  dialect: "mysql"
});

export const checkDataBaseConnection =async ()=>{
    try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}
export const SyncDataBase =async ()=>{
    try {
  const result =await sequelize.sync({alter:false,force:false});
  console.log('sync has been established successfully.');
//   console.log(result)
} catch (error) {
  console.error('Unable to sync to the database:', error);
}
}