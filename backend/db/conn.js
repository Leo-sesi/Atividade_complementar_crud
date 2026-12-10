const { Sequelize } = require('sequelize')

const db = new Sequelize('db_chocolate','root','Talentus',{
    port: 3306,
    host: 'localhost',
    dialect: 'mysql'
})

module.exports = db