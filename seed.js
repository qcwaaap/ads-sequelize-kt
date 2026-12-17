const { db, User, Ad, sync } = require('./models');

async function seed() {
  await sync();
  await db.transaction(async transaction => {
    const users = [
      ['Аня', 'anna@example.com'],
      ['Илья', 'ilya@example.com'],
      ['Вера', 'vera@example.com']
    ];
    const ids = [];
    for (const [name, email] of users) {
      const [user] = await User.findOrCreate({ where: { email }, defaults: { name }, transaction });
      ids.push(user.id);
    }

    const ads = [
      ['Штатив для камеры', 1700, ids[0]],
      ['Объектив 50 мм', 8400, ids[0]],
      ['Фоторюкзак', 5000, ids[1]],
      ['Набор светофильтров', 950.50, ids[2]]
    ];
    for (const [title, price, userId] of ads) {
      await Ad.findOrCreate({ where: { title, userId }, defaults: { price }, transaction });
    }
  });
}

if (require.main === module) {
  seed().then(() => console.log('База заполнена'))
    .catch(error => { console.error(error); process.exitCode = 1; })
    .finally(() => db.close());
}

module.exports = seed;
