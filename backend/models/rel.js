const Cliente = require('./Cliente')
const Cafe = require('./Cafe')

Cliente.hasMany(Cafe, {
    foreignKey: 'idCliente',
    as: 'cafeCliente',
    onDelete: 'CASCADE'
})

Cafe.belongsTo(Cliente, {
    foreignKey: 'idCliente',
    as: 'clienteCafe',
    allowNull: false
})

module.exports = { Cliente, Cafe }