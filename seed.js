const { sequelize, Category, Article } = require('./models');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    console.log('Таблицы categories и articles созданы.');

    // 3 категории
    const categories = await Category.bulkCreate([
      { name: 'Технологии', description: 'Новости IT и гаджетов' },
      { name: 'Спорт', description: 'Спортивные события и обзоры' },
      { name: 'Культура', description: 'Кино, книги, искусство' },
    ]);

    // 4 статьи, распределённые по категориям
    await Article.bulkCreate([
      {
        title: 'Вышел новый релиз Next.js',
        content: 'Разработчики представили обновление фреймворка с улучшенной производительностью.',
        views: 150,
        categoryId: categories[0].id,
      },
      {
        title: 'Обзор нового смартфона',
        content: 'Подробный тест камеры, батареи и производительности устройства.',
        views: 320,
        categoryId: categories[0].id,
      },
      {
        title: 'Итоги футбольного тура',
        content: 'Голы, таблица и ключевые моменты прошедших матчей.',
        views: 90,
        categoryId: categories[1].id,
      },
      {
        title: 'Главные книжные новинки года',
        content: 'Подборка произведений, которые стоит прочитать.',
        views: 75,
        categoryId: categories[2].id,
      },
    ]);

    console.log('Добавлено категорий:', categories.length);
    console.log('Добавлено статей: 4');
  } catch (error) {
    console.error('Ошибка при заполнении БД:', error);
  } finally {
    await sequelize.close();
  }
}

seed();