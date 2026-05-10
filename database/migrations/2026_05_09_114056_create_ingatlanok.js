import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('ingatlanok', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'kategoriak', // Hivatkozás a kategoriak táblára
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT'
    },
    description: { type: DataTypes.STRING },
    listingDate: { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW },
    isFreeOfDebt: { type: DataTypes.BOOLEAN, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    imageUrl: { type: DataTypes.STRING },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }
  });
}

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('ingatlanok');
}

export { up, down }
