require('dotenv').config();
const { Sequelize } = require('sequelize');


const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      dialect: 'mysql',
    }
  );
sequelize
  .authenticate()
  .then(() => {
    console.log(
      "Database has been connected successfully"
    );
  })
  .catch((err) => {
    console.error(
      "Connection failed Database not connected  error:",
      err
    );
  });
module.exports = sequelize;

