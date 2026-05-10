import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'
import Kategoria from './kategoria.js' // Fontos, hogy be legyen importálva!

const Ingatlan = sequelize.define('ingatlanok', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: true },
    listingDate: { 
        type: DataTypes.DATEONLY, 
        allowNull: false, 
        defaultValue: DataTypes.NOW 
    },
    isFreeOfDebt: { type: DataTypes.BOOLEAN, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    imageUrl: { type: DataTypes.STRING, allowNull: true },
}, {
    timestamps: false,
    freezeTableName: true
})

// ITT ADD MEG A KAPCSOLATOT:
Ingatlan.belongsTo(Kategoria, { foreignKey: 'categoryId', as: 'kategoria_besorolas' });

export default Ingatlan
