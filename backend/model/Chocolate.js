const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Chocolate = db.define('chocolate',{
    codChocolate:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tipo:{
        type: DataTypes.ENUM('AMARGO','LEITE','BRANCO'),
        allowNull: false
    },
    peso:{
        type: DataTypes.FLOAT,
        allowNull: false
    },
    quantidade:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    idFornecedor:{
        type: DataTypes.INTEGER,
        allowNull: false,
        references:{
            key: 'codFornecedor',
            model: 'fornecedor'
        }
    }
},{
    timestamps: false,
    tableName: 'chocolate'
})

module.exports = Chocolate