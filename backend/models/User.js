module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'client',
    },
    client_card_number: {
      type: DataTypes.STRING,
      references: {
        model: 'clients',
        key: 'card_number',
      },
    },
  }, {
    tableName: 'users',
    timestamps: false,
  });

  return User;
};