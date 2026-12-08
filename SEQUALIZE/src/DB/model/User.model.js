import { DataTypes } from "sequelize"
import {sequelize} from "../connection.db.js"

export const UserModel=sequelize.define('User',{
firstName:{
    type:DataTypes.STRING,
    allowNull:false,
    field:'u_firstName',
    validate:{
        notEmpty:true
    }
    },
    middleName:{
    type:DataTypes.STRING,
    allowNull:false,
    field:'u_middleName'
    },
    lastName:{
    type:DataTypes.STRING,
    allowNull:false,
    field:'u_lastName'
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false,
        field:'u_email'
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false,
        field:'u_password'
    }
    ,
    confirmEmail:{
        type:DataTypes.BOOLEAN,
        defaultValue:false,
        allowNull:false,
        field:'u_confirmEmail'
    },
    gender:{
        type:DataTypes.ENUM('male','female'),
        defaultValue:'male',
        field:'u_gender'
    },
    DOB:{
        type:DataTypes.DATE,
        allowNull:true,
        field:'u_DOB'
    }
},

{

})