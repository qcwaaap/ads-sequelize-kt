const { Op } = require('sequelize');
const { db, User, Ad } = require('./models');

function allAds() {
  return Ad.findAll({ include: User, order: [['id', 'ASC']] });
}

function adsByEmail(email) {
  return Ad.findAll({ include: { model: User, where: { email } } });
}

function cheapAds() {
  return Ad.findAll({ include: User, where: { price: { [Op.lt]: 5000 } } });
}

function createAd(title, price, userId) {
  return Ad.create({ title, price, userId });
}

function userByEmail(email) {
  return User.findOne({ where: { email } });
}

async function main() {
  const email = 'anna@example.com';
  const user = await userByEmail(email);
  if (!user) throw new Error('Сначала выполните npm run seed');
  console.log('Пользователь по email:', user.toJSON());

  const title = 'Плёночный фотоаппарат';
  const existing = await Ad.findOne({ where: { title, userId: user.id } });
  const ad = existing || await createAd(title, 3200, user.id);
  console.log(existing ? 'Уже добавлено:' : 'Создано:', ad.title);
  console.log('По ID:', (await Ad.findByPk(ad.id)).toJSON());

  console.log('Все объявления с авторами');
  console.table((await allAds()).map(item => ({
    title: item.title, price: item.price, author: item.User.name
  })));
  console.log('Объявления автора', email, (await adsByEmail(email)).map(item => item.title));
  console.log('Дешевле 5000 ₽:', (await cheapAds()).map(item => item.title));
}

if (require.main === module) {
  main().catch(error => { console.error(error); process.exitCode = 1; })
    .finally(() => db.close());
}

module.exports = { allAds, adsByEmail, cheapAds, createAd, userByEmail };
