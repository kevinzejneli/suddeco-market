const { Router } = require('express');
const { Article } = require('../models');

const router = Router();

// Helper to parse sort parameter
const parseSort = (sortStr) => {
  if (!sortStr) return [['created_at', 'DESC']];
  const field = sortStr.startsWith('-') ? sortStr.slice(1) : sortStr;
  const direction = sortStr.startsWith('-') ? 'DESC' : 'ASC';
  const fieldMap = { 'created_date': 'created_at' };
  return [[fieldMap[field] || field, direction]];
};

// List articles
router.get('/', async (req, res) => {
  try {
    const { sort = '-created_date', limit = 100 } = req.query;
    const articles = await Article.findAll({
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(articles);
  } catch (error) {
    console.error('List articles error:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// Filter articles
router.post('/filter', async (req, res) => {
  try {
    const { query = {}, sort = '-created_date', limit = 100 } = req.body;
    const where = {};

    if (query.category) where.category = query.category;
    if (query.featured !== undefined) where.featured = query.featured;
    if (query.author) where.author = query.author;

    const articles = await Article.findAll({
      where,
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(articles);
  } catch (error) {
    console.error('Filter articles error:', error);
    res.status(500).json({ error: 'Failed to filter articles' });
  }
});

// Get single article
router.get('/:id', async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    console.error('Get article error:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

// Create article
router.post('/', async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (error) {
    console.error('Create article error:', error);
    res.status(500).json({ error: 'Failed to create article' });
  }
});

module.exports = router;
