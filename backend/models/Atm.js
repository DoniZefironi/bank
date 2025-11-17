module.exports = (sequelize, DataTypes) => {
  const Atm = sequelize.define('Atm', {
    atm_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bank_code: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: 'atms',
    timestamps: false,
  });

  return Atm;
};