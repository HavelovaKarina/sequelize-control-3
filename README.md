# Контрольная точка №3 — Модели Sequelize

Консольный проект на Node.js с Sequelize и SQLite.

## Предметная область
Онлайн-журнал / новостной портал.

## Модели
- `Category` — категории статей: `name` (STRING, not null, unique), `description` (STRING)
- `Article` — статьи: `title` (STRING, not null), `content` (TEXT, not null), `views` (INTEGER, по умолчанию 0)

## Связь
Один-ко-многим (1:N):
- `Category.hasMany(Article, { foreignKey: 'categoryId', as: 'articles' })`
- `Article.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' })`

В таблице `articles` создаётся внешний ключ `categoryId`.

## Запуск
1. Установить зависимости:
   npm install
2. Создать таблицы и заполнить тестовыми данными:
   node seed.js
3. Выполнить запросы:
   node queries.js