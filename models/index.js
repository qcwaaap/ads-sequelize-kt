const { Sequelize } = require('sequelize');
const path = require('node:path');

const db = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.ADS_DB || path.join(process.cwd(), 'ads.sqlite'),
  logging: false
});

const User = require('./User')(db);
const Ad = require('./Ad')(db);

User.hasMany(Ad, { foreignKey: 'userId' });
Ad.belongsTo(User, { foreignKey: 'userId' });

async function sync() {
  await db.sync();
}

module.exports = { db, User, Ad, sync };
