const Fornecedor = require('./Fornecedor')
const Chocolate = require('./Chocolate')

Fornecedor.hasMany(Chocolate,{
    foreignKey: 'idFornecedor',
    as: 'chocolateFornecedor',
    onDelete: 'CASCADE'
})

Chocolate.belongsTo(Fornecedor,{
    foreignKey: 'idFornecedor',
    as: 'fornecedorSuco',
    allowNull: false
})

module.exports = {Fornecedor, Chocolate}