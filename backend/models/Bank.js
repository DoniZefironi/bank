module.exports = (sequelize, DataTypes) => {
  const Bank = sequelize.define('Bank', {
    bank_code: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    legal_address: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  }, {
    tableName: 'banks',
    timestamps: false,
  });

  return Bank;
};