const {DataTypes} =require('sequelize');
const sequelize = require("../config/db");

const Student = sequelize.define("Student" , {


    username: {
        type: DataTypes.STRING,
        required: true
    },
    age:{
        type: DataTypes.STRING

    },
    phone: {
        type: DataTypes.STRING

    },
    email: {
        type: DataTypes.STRING,
        allowNull : false,
        unique: true
    }
})

module.exports =Student;