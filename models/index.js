const sequelize = require('../database');
const Category = require('./Category');
const Article = require('./Article');

// Одна категория имеет много статей
Category.hasMany(Article, { foreignKey: 'categoryId', as: 'articles' });
// Каждая статья принадлежит одной категории
Article.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

module.exports = { sequelize, Category, Article };