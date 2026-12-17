process.env.ADS_DB = ':memory:';
const test = require('node:test');
const assert = require('node:assert/strict');
const seed = require('./seed');
const { db, User, Ad } = require('./models');
const { allAds, adsByEmail, cheapAds, createAd, userByEmail } = require('./queries');

test('Доска объявлений', async t => {
  t.after(() => db.close());
  await seed();
  await seed();
  assert.equal(await User.count(), 3);
  assert.equal(await Ad.count(), 4);
  const anna = await userByEmail('anna@example.com');
  const ad = await createAd('Вспышка', 4000, anna.id);
  assert.equal((await Ad.findByPk(ad.id)).title, 'Вспышка');
  assert.equal((await Ad.findAll()).length, 5);
  assert.ok((await allAds()).every(item => item.User.id === item.userId));
  const own = await adsByEmail(anna.email);
  assert.equal(own.length, 3);
  assert.ok(own.every(item => item.userId === anna.id));
  assert.deepEqual((await cheapAds()).map(item => item.price).sort((a,b) => a-b), [950.5, 1700, 4000]);
  await assert.rejects(createAd('Камера', 500, 999), { name: 'SequelizeForeignKeyConstraintError' });
  await assert.rejects(User.create({ name: 'Оля', email: anna.email }), { name: 'SequelizeUniqueConstraintError' });
  await assert.rejects(User.create({ name: 'Оля', email: 'ошибка' }), { name: 'SequelizeValidationError' });
});
