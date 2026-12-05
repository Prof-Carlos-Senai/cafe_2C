const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Cafe = db.define('cafe', {
    codCafe: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tipo: {
        type: DataTypes.ENUM('ARABICA', 'ROBUSTA', 'BLEND'),
        allowNull: false
    },
    peso: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    idCliente: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            key: 'codCliente',
            model: 'clientes'
        }
    }
}, {
    timestamps: false,
    tableName: 'cafes'
})

module.exports = Cafe