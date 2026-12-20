const { Op } = require('sequelize');
const { sequelize, Category, Article } = require('./models');

async function runQueries() {
  try {
    await sequelize.authenticate();

    // 1. findAll() — все статьи
    console.log('=== 1. findAll(): все статьи ===');
    const allArticles = await Article.findAll();
    allArticles.forEach((a) =>
      console.log(`#${a.id} ${a.title} (просмотров: ${a.views})`)
    );

    // 2. findByPk() — статья по id
    console.log('\n=== 2. findByPk(1): статья по id ===');
    const oneArticle = await Article.findByPk(1);
    if (oneArticle) {
      console.log(`Найдена статья: «${oneArticle.title}»`);
    }

    // 3. findAll({ where }) — фильтр по одному полю
    console.log('\n=== 3. findAll({ where }): статьи категории categoryId = 1 ===');
    const techArticles = await Article.findAll({
      where: { categoryId: 1 },
    });
    techArticles.forEach((a) => console.log(`— ${a.title}`));

    // Дополнительно: фильтр по числу просмотров (Op.gte)
    console.log('\nСтатьи с просмотрами >= 100:');
    const popularArticles = await Article.findAll({
      where: { views: { [Op.gte]: 100 } },
    });
    popularArticles.forEach((a) => console.log(`— ${a.title} (${a.views})`));

    // 4. findAll({ include }) — с вложенной сущностью
    console.log('\n=== 4. findAll({ include }): категории со статьями ===');
    const categoriesWithArticles = await Category.findAll({
      include: [
        {
          model: Article,
          as: 'articles',
        },
      ],
    });
    for (const c of categoriesWithArticles) {
      console.log(`${c.name}: ${c.articles.map((a) => a.title).join('; ') || '(нет статей)'}`);
    }

    // 5. create() — создать новую запись
    console.log('\n=== 5. create(): создание новой статьи ===');
    const newArticle = await Article.create({
      title: 'Пять советов по работе с Sequelize',
      content: 'Краткое руководство для начинающих.',
      views: 10,
      categoryId: 1,
    });
    console.log('Создана статья:', newArticle.title, 'id =', newArticle.id);
  } catch (error) {
    console.error('Ошибка при выполнении запросов:', error);
  } finally {
    await sequelize.close();
  }
}

runQueries();