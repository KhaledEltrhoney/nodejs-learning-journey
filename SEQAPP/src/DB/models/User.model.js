import { DataTypes } from "sequelize"
import {sequelize} from "../connection.db.js"

export const UserModel = sequelize.define('user',
    {
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true,
            field:'U_id'
        },
        firstName:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"U_firstName",
            validate:{
                notEmpty:{msg:"name is required"},
                len:{msg:"minimum length should be 2 " , args:[2,20]}
            }
        },
        middleName:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"U_middleName"
        },
        lastName:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"U_lastName"
        },
        fullName:{
            type:DataTypes.VIRTUAL,
            set(value){
                const [firstName,middleName,lastName] = value.split(" ")
                this.setDataValue("firstName",firstName)
                this.setDataValue("middleName",middleName)
                this.setDataValue("lastName",lastName)
            },
            get(){
                return this.getDataValue("firstName")+" "+this.getDataValue("middleName")+" "+this.getDataValue("lastName")
            }
        },
        email:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"U_email",
            unique:true
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"U_password"
        },
        confirmEmail:{
            type:DataTypes.BOOLEAN,
            defaultValue:false,
            field:"U_confirmEmail"
        },
        gender:{
            type:DataTypes.ENUM('male','female'),
            defaultValue:"male",
            field:"U_gender"
        },
        DOB:{
            type:DataTypes.DATE,
            field:"U_DOB"
        },
    },{
        paranoid:true
    }
)