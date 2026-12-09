import { DataTypes, Model } from "sequelize"
import {sequelize} from "../connection.db.js"
import { UserModel } from "./User.model.js";

export class Blog extends Model {
    async checkUserExist(id){
        const user = await UserModel.findByPk(id)
        if(!user){
            throw new Error("cannot create user for In-valid auther")
        }
        return true
    }
}

Blog.init({
    id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        field:"B_id"
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false,
        field:"B_title",
        validate:{
            len:[2,1000]
        }
    },
    content:{
        type:DataTypes.STRING,
        allowNull:false,
        field:"B_content",
        validate:{
            len:[2,6000]
        }
    }
},{
    sequelize,
    updatedAt:"B_updatedAt",
    createdAt:"B_createdAt"
})

Blog.belongsTo(UserModel,{
    onDelete:"CASCADE",
    onUpdate:"CASCADE",
    foreignKey:{
        name:"B_auther_id",
        allowNull:false
    }
})

UserModel.hasMany(Blog,{
    foreignKey:{
        name:"B_auther_id",
        allowNull:false
    }
})