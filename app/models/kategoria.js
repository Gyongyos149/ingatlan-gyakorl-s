import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Kategoria = sequelize.define('kategoriak', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Kategoria
