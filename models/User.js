const { DataTypes } = require('sequelize');

module.exports = db => db.define('User', {
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  }
});
