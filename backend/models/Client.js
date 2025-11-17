module.exports = (sequelize, DataTypes) => {
  const Client = sequelize.define('Client', {
    card_number: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false,
    },
    full_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    bank_code: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: 'clients',
    timestamps: false,
  });

  return Client;
};