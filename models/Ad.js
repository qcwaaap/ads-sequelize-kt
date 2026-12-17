const { DataTypes } = require('sequelize');

module.exports = db => db.define('Ad', {
  title: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { isDecimal: true, min: 0 } },
  userId: { type: DataTypes.INTEGER, allowNull: false }
});
