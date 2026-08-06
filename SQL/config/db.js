const {Sequelize} = require("Sequelize");

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: "mysql" // It defines what kind of database I'm using..
    }

);
const connectDB = async ()=>{
    try{
        await sequelize.authenticate();
        console.log("MySQL Connected Successfully");
        await sequelize.sync(); // It creates a table bydefault It creates Student table
    }
    catch(err)
    {
        console.log(err.message);
        process.exit(1);
    }
}

module.exports = sequelize;
module.exports.connectDB = connectDB;